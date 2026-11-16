export default async function handler(req, res) {
  // CORS configuration for app and web inspection
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-App-Id, User-Agent');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const kvUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || process.env.STORAGE_REST_API_URL || process.env.STORAGE_URL || 'https://credible-earwig-171286.upstash.io';
  const kvToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || process.env.STORAGE_REST_API_TOKEN || 'gQAAAAAAAp0WAAIgcDJhNzNjMWZkNTA3MzI0YTY4OGUwZGMxYWVhYzVhMGRlZg';

  async function kvPipeline(commands) {
    if (!kvUrl || !kvToken || !Array.isArray(commands) || commands.length === 0) return [];
    try {
      const resp = await fetch(`${kvUrl}/pipeline`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${kvToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(commands)
      });
      if (!resp.ok) return [];
      const data = await resp.json();
      return Array.isArray(data) ? data.map(d => d.result) : [];
    } catch (e) {
      console.error('KV Pipeline Error:', e);
      return [];
    }
  }

  const query = req.query || {};
  const action = query.action;
  const key = query.key;
  const event = query.event;
  const batch = query.batch;
  const dept = query.dept;
  const deviceId = query.deviceId;

  // 1. PING / HIT EVENT (Records telemetry)
  if (action === 'hit' || event === 'ping') {
    const today = new Date().toISOString().slice(0, 10).replace(/-/g, '_');
    const cmds = [];

    if (key) {
      cmds.push(['INCR', `sked:${key}`]);
    }

    if (deviceId) {
      // Idempotent device sets
      cmds.push(['SADD', 'sked:unique_devices', deviceId]);
      cmds.push(['SADD', `sked:dau_${today}`, deviceId]);
      cmds.push(['EXPIRE', `sked:dau_${today}`, '604800']); // 7 days retention

      if (batch) {
        cmds.push(['SADD', `sked:batch_set_${batch}`, deviceId]);
      }
      if (dept) {
        cmds.push(['SADD', `sked:dept_set_${dept}`, deviceId]);
      }
    } else {
      if (batch) cmds.push(['INCR', `sked:batch_${batch}`]);
      if (dept) cmds.push(['INCR', `sked:dept_${dept}`]);
    }

    if (cmds.length > 0) {
      await kvPipeline(cmds);
    }

    return res.status(200).json({ status: 'ok' });
  }

  // 2. QUERY TELEMETRY (For Executive System Console)
  const today = new Date().toISOString().slice(0, 10).replace(/-/g, '_');

  const pipelineResults = await kvPipeline([
    ['SCARD', 'sked:unique_devices'],
    ['GET', 'sked:installs'],
    ['SCARD', `sked:dau_${today}`],
    ['GET', `sked:dau_${today}`],
    ['GET', `sked:syncs_${today}`],
    // Cohorts
    ['SCARD', 'sked:batch_set_2026'],
    ['GET', 'sked:batch_2026'],
    ['SCARD', 'sked:batch_set_2025'],
    ['GET', 'sked:batch_2025'],
    ['SCARD', 'sked:batch_set_2024'],
    ['GET', 'sked:batch_2024'],
    ['SCARD', 'sked:batch_set_2023'],
    ['GET', 'sked:batch_2023'],
    ['SCARD', 'sked:batch_set_other'],
    ['GET', 'sked:batch_other'],
    // Departments
    ['SCARD', 'sked:dept_set_cse'],
    ['GET', 'sked:dept_cse'],
    ['SCARD', 'sked:dept_set_mgmt'],
    ['GET', 'sked:dept_mgmt'],
    ['SCARD', 'sked:dept_set_ece'],
    ['GET', 'sked:dept_ece'],
    ['SCARD', 'sked:dept_set_mech'],
    ['GET', 'sked:dept_mech'],
    ['SCARD', 'sked:dept_set_bio'],
    ['GET', 'sked:dept_bio'],
    ['SCARD', 'sked:dept_set_pharma'],
    ['GET', 'sked:dept_pharma'],
    ['SCARD', 'sked:dept_set_law'],
    ['GET', 'sked:dept_law'],
    ['SCARD', 'sked:dept_set_design'],
    ['GET', 'sked:dept_design'],
    ['SCARD', 'sked:dept_set_other'],
    ['GET', 'sked:dept_other']
  ]);

  const [
    uniqueSetCount, installsKeyCount,
    dauSetCount, dauKeyCount,
    widgetSyncs,
    b2026Set, b2026Key,
    b2025Set, b2025Key,
    b2024Set, b2024Key,
    b2023Set, b2023Key,
    bOtherSet, bOtherKey,
    dCseSet, dCseKey,
    dMgmtSet, dMgmtKey,
    dEceSet, dEceKey,
    dMechSet, dMechKey,
    dBioSet, dBioKey,
    dPharmaSet, dPharmaKey,
    dLawSet, dLawKey,
    dDesignSet, dDesignKey,
    dOtherSet, dOtherKey
  ] = pipelineResults;

  const totalInstalls = Number(uniqueSetCount) || Number(installsKeyCount) || 0;
  const dauToday = Number(dauSetCount) || Number(dauKeyCount) || 0;

  return res.status(200).json({
    totalInstalls,
    dauToday,
    widgetSyncsToday: Number(widgetSyncs) || 0,
    batch2026: Number(b2026Set) || Number(b2026Key) || 0,
    batch2025: Number(b2025Set) || Number(b2025Key) || 0,
    batch2024: Number(b2024Set) || Number(b2024Key) || 0,
    batch2023: Number(b2023Set) || Number(b2023Key) || 0,
    batchOther: Number(bOtherSet) || Number(bOtherKey) || 0,
    deptCse: Number(dCseSet) || Number(dCseKey) || 0,
    deptMgmt: Number(dMgmtSet) || Number(dMgmtKey) || 0,
    deptEce: Number(dEceSet) || Number(dEceKey) || 0,
    deptMech: Number(dMechSet) || Number(dMechKey) || 0,
    deptBio: Number(dBioSet) || Number(dBioKey) || 0,
    deptPharma: Number(dPharmaSet) || Number(dPharmaKey) || 0,
    deptLaw: Number(dLawSet) || Number(dLawKey) || 0,
    deptDesign: Number(dDesignSet) || Number(dDesignKey) || 0,
    deptOther: Number(dOtherSet) || Number(dOtherKey) || 0,
    isLive: Boolean(kvUrl && kvToken)
  });
}
