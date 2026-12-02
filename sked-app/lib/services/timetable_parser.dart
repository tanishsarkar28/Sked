import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/class_entry.dart';

/// On-device timetable parser — Dart port of TimetableParser.kt.
///
/// Parses the HTML fragment returned by the ASP.NET PageMethod:
///   POST https://ums.lpu.in/lpuums/frmMyCurrentTimeTable.aspx/GetTimeTable
class TimetableParser {
  static const String prefsAllEntries = 'all_entries';
  static const String prefsToday = 'sked_today_entries';
  static const String prefsUserId = 'sked_user_id';

  static const Map<String, String> typeLabels = {
    'L': 'Lecture',
    'P': 'Practical',
    'T': 'Tutorial',
    'M': 'Make-up',
    'A': 'Adjustment',
  };

  static const List<String> dayNames = [
    'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
  ];

  static final RegExp _openPopupRegex = RegExp(
    r'openPopup\(\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*\)',
  );

  static final RegExp _teacherRegex = RegExp(r'Teacher:\s*\d+::(.+)$', caseSensitive: false);
  static final RegExp _sectionRegex = RegExp(r'S:([^\s/]+)');
  static final RegExp _groupRegex = RegExp(r'G:([^\s/]+)');

  static String parseTeacher(String description) {
    final m = _teacherRegex.firstMatch(description);
    return m?.group(1)?.trim() ?? 'Unknown';
  }

  static String parseSection(String description) {
    final m = _sectionRegex.firstMatch(description);
    return m?.group(1)?.trim() ?? '';
  }

  static String parseGroup(String description) {
    final m = _groupRegex.firstMatch(description);
    return m?.group(1)?.trim() ?? '';
  }

  static (String start, String end) parseTimeRange(String range) {
    // BUG-17 FIX: split on ASCII hyphen, en-dash (\u2013), or em-dash (\u2014)
    final parts = range.split(RegExp(r'[-\u2013\u2014]'));
    final start = parts.isNotEmpty ? parts[0].trim() : '';
    final end = parts.length > 1 ? parts[1].trim() : '';
    return (start, end);
  }

  static String parseType(String code) {
    return typeLabels[code] ?? code;
  }

  static final RegExp _dateInDescRegex = RegExp(
    r'(\d{4}-\d{1,2}-\d{1,2}|\d{1,2}[-/]\d{1,2}[-/]\d{2,4}|\d{1,2}[-\s][A-Za-z]{3}[-\s]\d{2,4})',
  );

  static const Map<String, int> _monthMap = {
    'jan': 1, 'feb': 2, 'mar': 3, 'apr': 4, 'may': 5, 'jun': 6,
    'jul': 7, 'aug': 8, 'sep': 9, 'oct': 10, 'nov': 11, 'dec': 12,
  };

  /// Computes Sunday 23:59:59.999 of the week containing the makeup date
  /// (parsed from [description] if present, otherwise [fallbackNow]).
  static int computeMakeupWeekEndMillis(String description, {DateTime? fallbackNow}) {
    DateTime anchor = fallbackNow ?? DateTime.now();
    final match = _dateInDescRegex.firstMatch(description);
    if (match != null) {
      final raw = match.group(1)!.trim();
      final iso = DateTime.tryParse(raw);
      if (iso != null) {
        anchor = iso;
      } else {
        final numMatch = RegExp(r'^(\d{1,2})[-/](\d{1,2})[-/](\d{2,4})$').firstMatch(raw);
        if (numMatch != null) {
          final d = int.parse(numMatch.group(1)!);
          final m = int.parse(numMatch.group(2)!);
          var y = int.parse(numMatch.group(3)!);
          if (y < 100) y += 2000;
          if (m >= 1 && m <= 12 && d >= 1 && d <= 31) {
            anchor = DateTime(y, m, d);
          }
        } else {
          final monMatch = RegExp(r'^(\d{1,2})[-\s]([A-Za-z]{3})[-\s](\d{2,4})$').firstMatch(raw);
          if (monMatch != null) {
            final d = int.parse(monMatch.group(1)!);
            final m = _monthMap[monMatch.group(2)!.toLowerCase()];
            var y = int.parse(monMatch.group(3)!);
            if (y < 100) y += 2000;
            if (m != null && d >= 1 && d <= 31) {
              anchor = DateTime(y, m, d);
            }
          }
        }
      }
    }
    final daysUntilSunday = DateTime.sunday - anchor.weekday;
    final sunday = DateTime(anchor.year, anchor.month, anchor.day + daysUntilSunday, 23, 59, 59, 999);
    return sunday.millisecondsSinceEpoch;
  }

  static String todayName() {
    final dt = DateTime.now();
    // DateTime weekday: 1 = Monday, ..., 7 = Sunday
    // Map to dayNames array where 0 = Sunday, 1 = Monday, ...
    final sundayZeroIndex = dt.weekday % 7;
    return dayNames[sundayZeroIndex];
  }

  /// Parses the raw response from GetTimeTable (JSON string or HTML).
  static List<ClassEntry> parse(String rawResponse) {
    final html = extractHtml(rawResponse);
    if (html.trim().isEmpty) return [];

    // Unescape HTML entities so openPopup(&quot;...&quot;) becomes openPopup("...")
    final normalized = html
        .replaceAll('&quot;', '"')
        .replaceAll('&#39;', "'")
        .replaceAll('&amp;', '&');

    final entries = <ClassEntry>[];

    for (final match in _openPopupRegex.allMatches(normalized)) {
      final description = match.group(1) ?? '';
      final timeRange = match.group(2) ?? '';
      final day = match.group(3) ?? '';
      final room = match.group(4) ?? '';
      final courseCode = match.group(5) ?? '';
      final typeCode = match.group(6) ?? '';

      final (start, end) = parseTimeRange(timeRange);

      final baseEntry = ClassEntry(
        day: day.trim(),
        timeRange: timeRange.trim(),
        start: start,
        end: end,
        room: room.trim(),
        courseCode: courseCode.trim(),
        type: parseType(typeCode.trim()),
        teacher: parseTeacher(description),
        section: parseSection(description),
        group: parseGroup(description),
        description: description.trim(),
      );
      entries.add(
        baseEntry.isMakeup
            ? ClassEntry(
                day: baseEntry.day,
                timeRange: baseEntry.timeRange,
                start: baseEntry.start,
                end: baseEntry.end,
                room: baseEntry.room,
                courseCode: baseEntry.courseCode,
                type: baseEntry.type,
                teacher: baseEntry.teacher,
                section: baseEntry.section,
                group: baseEntry.group,
                description: baseEntry.description,
                makeupWeekEndMillis: computeMakeupWeekEndMillis(description),
              )
            : baseEntry,
      );
    }

    return entries;
  }

  /// Extracts HTML string from possible response formats (JSON object, double encoded, raw HTML).
  static String extractHtml(String rawResponse) {
    var trimmed = rawResponse.trim();

    // Handle double-encoded JSON string from WebView evaluateJavascript
    if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
      try {
        final decoded = jsonDecode('{"v":$trimmed}') as Map<String, dynamic>;
        trimmed = (decoded['v'] as String? ?? '').trim();
      } catch (_) {}
    }

    // If it starts with '<', it's already HTML
    if (trimmed.startsWith('<')) return trimmed;

    // Try to parse as JSON
    try {
      final decoded = jsonDecode(trimmed);
      if (decoded is Map<String, dynamic>) {
        if (decoded.containsKey('d') && decoded['d'] is String) {
          return decoded['d'] as String;
        }
      }
      return trimmed;
    } catch (_) {
      return trimmed;
    }
  }

  /// Filter entries for a specific day (case-insensitive), sorted by start time.
  static List<ClassEntry> filterByDay(List<ClassEntry> entries, String dayName) {
    final now = DateTime.now().millisecondsSinceEpoch;
    final filtered = entries
        .where((e) => e.day.toLowerCase() == dayName.toLowerCase() && !e.isMakeupExpired(now))
        .toList();
    // BUG-05 FIX: sort by numeric startMinutes, not string ("9:20" > "10:20" lexicographically)
    filtered.sort((a, b) => a.startMinutes.compareTo(b.startMinutes));
    return filtered;
  }

  /// Group all entries by day name. Each day's list is sorted by start time.
  static Map<String, List<ClassEntry>> groupByDay(List<ClassEntry> entries) {
    final now = DateTime.now().millisecondsSinceEpoch;
    final map = <String, List<ClassEntry>>{};
    for (final e in entries) {
      if (e.isMakeupExpired(now)) continue;
      map.putIfAbsent(e.day, () => []).add(e);
    }
    for (final day in map.keys) {
      // BUG-05 FIX: sort by numeric startMinutes, not string
      map[day]!.sort((a, b) => a.startMinutes.compareTo(b.startMinutes));
    }
    return map;
  }

  // ── SharedPreferences persistence ────────────────────────────────────────

  static Future<void> saveToPrefs(List<ClassEntry> entries, String userId) async {
    final prefs = await SharedPreferences.getInstance();
    final allJson = jsonEncode(entries.map((e) => e.toJson()).toList());
    final todayEntries = filterByDay(entries, todayName());
    final todayJson = jsonEncode(todayEntries.map((e) => e.toJson()).toList());

    await prefs.setString(prefsAllEntries, allJson);
    await prefs.setString(prefsToday, todayJson);
    await prefs.setString(prefsUserId, userId);
  }

  static Future<List<ClassEntry>> loadFromPrefs() async {
    final prefs = await SharedPreferences.getInstance();
    final raw = prefs.getString(prefsAllEntries);
    if (raw == null || raw.trim().isEmpty) return [];

    try {
      final decoded = jsonDecode(raw) as List<dynamic>;
      final now = DateTime.now().millisecondsSinceEpoch;
      return decoded
          .map((e) => ClassEntry.fromJson(e as Map<String, dynamic>))
          .where((e) => !e.isMakeupExpired(now))
          .toList();
    } catch (_) {
      return [];
    }
  }

  static Future<List<ClassEntry>> loadTodayFromPrefs() async {
    final prefs = await SharedPreferences.getInstance();
    final raw = prefs.getString(prefsToday);
    if (raw == null || raw.trim().isEmpty) return [];

    try {
      final decoded = jsonDecode(raw) as List<dynamic>;
      final now = DateTime.now().millisecondsSinceEpoch;
      return decoded
          .map((e) => ClassEntry.fromJson(e as Map<String, dynamic>))
          .where((e) => !e.isMakeupExpired(now))
          .toList();
    } catch (_) {
      return [];
    }
  }
}
