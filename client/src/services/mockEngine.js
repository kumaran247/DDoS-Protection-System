// Mock Engine for DDoS Shield - enables full functionality in static/Live Server environments
const COUNTRIES = [
  'United States', 'China', 'Russia', 'India', 'Brazil',
  'Germany', 'United Kingdom', 'France', 'Japan', 'Australia',
  'Canada', 'South Korea', 'Netherlands', 'Singapore',
];

const ENDPOINTS = [
  '/api/health', '/api/users', '/api/login', '/api/data',
  '/api/products', '/api/search', '/api/upload', '/',
];

const randomIp = () =>
  `${Math.floor(Math.random() * 223) + 1}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;

const randomCountry = () => COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
const randomEndpoint = () => ENDPOINTS[Math.floor(Math.random() * ENDPOINTS.length)];
const randomUserAgent = (isAttack) => {
  if (isAttack) return 'Bot/1.0 (compatible; AttackBot)';
  const agents = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X) Safari/17.0',
    'Mozilla/5.0 (Linux; Android 13) Chrome/119.0',
    'curl/8.0.1',
  ];
  return agents[Math.floor(Math.random() * agents.length)];
};

// Initial Seed Data
const createInitialLogs = () => {
  const logs = [];
  const now = Date.now();
  for (let i = 0; i < 25; i++) {
    const isAttack = i % 4 === 0;
    const attackType = isAttack ? (i % 8 === 0 ? 'SYN Flood' : 'HTTP Flood') : 'Normal Traffic';
    logs.push({
      _id: `log_${i + 1}`,
      ip: isAttack ? '185.220.101.5' : randomIp(),
      requests: isAttack ? Math.floor(Math.random() * 40) + 15 : Math.floor(Math.random() * 5) + 1,
      type: isAttack ? attackType : 'Normal',
      attackType,
      endpoint: randomEndpoint(),
      userAgent: randomUserAgent(isAttack),
      country: randomCountry(),
      status: isAttack ? (i % 8 === 0 ? 'Blocked' : 'Suspicious') : 'Allowed',
      threatLevel: isAttack ? 'High' : 'Low',
      timestamp: new Date(now - (25 - i) * 60000).toISOString(),
    });
  }
  return logs;
};

class MockEngine {
  constructor() {
    this.logs = createInitialLogs();
    this.blockedIps = [
      { _id: 'b1', ip: '185.220.101.5', reason: 'SYN Flood', blockedAt: new Date(Date.now() - 3600000).toISOString() },
      { _id: 'b2', ip: '45.154.255.88', reason: 'HTTP Flood', blockedAt: new Date(Date.now() - 7200000).toISOString() },
      { _id: 'b3', ip: '194.26.29.112', reason: 'Botnet Attack', blockedAt: new Date(Date.now() - 14400000).toISOString() },
    ];
    this.firewallRules = [
      { _id: 'f1', type: 'IP Block', value: '185.220.101.5', description: 'Known Botnet C2 Node', active: true, createdAt: new Date().toISOString() },
      { _id: 'f2', type: 'Country Block', value: 'Unknown', description: 'Drop traffic from anonymous proxies', active: true, createdAt: new Date().toISOString() },
      { _id: 'f3', type: 'User Agent Block', value: 'AttackBot', description: 'Block automated attack scrapers', active: true, createdAt: new Date().toISOString() },
    ];
    this.notifications = [
      { _id: 'n1', type: 'Attack Detected', message: 'SYN Flood detected from 185.220.101.5 - 120 requests', severity: 'Critical', read: false, createdAt: new Date().toISOString() },
      { _id: 'n2', type: 'IP Blocked', message: 'Firewall automatically blocked 45.154.255.88', severity: 'High', read: false, createdAt: new Date().toISOString() },
    ];
    this.users = [
      { _id: 'u1', name: 'Security Admin', email: 'admin@gmail.com', role: 'admin', createdAt: new Date().toISOString() },
      { _id: 'u2', name: 'Security Analyst', email: 'viewer@gmail.com', role: 'viewer', createdAt: new Date().toISOString() },
    ];
    this.simulationState = {
      running: false,
      requestCount: 2450,
      status: 'Idle',
      logs: this.logs.slice(0, 10),
    };
    this.mockSocket = null;
  }

  setMockSocket(socket) {
    this.mockSocket = socket;
  }

  broadcast(event, data) {
    if (this.mockSocket) {
      this.mockSocket.emit(event, data);
    }
  }

  generateBatch({ numRequests = 50, requestRate = 50, sourceIp, attackType = 'Normal Traffic', isAttack = false }) {
    const newLogs = [];
    const baseIp = sourceIp || (isAttack && attackType === 'SYN Flood' ? '185.220.101.5' : randomIp());
    const type = isAttack ? attackType : 'Normal';
    const now = new Date();

    for (let i = 0; i < numRequests; i++) {
      const currentIp = isAttack && attackType === 'Botnet Attack' ? randomIp() : baseIp;
      const isBlocked = this.blockedIps.some((b) => b.ip === currentIp);

      const log = {
        _id: `log_${Date.now()}_${i}`,
        ip: currentIp,
        requests: isAttack ? Math.floor(Math.random() * 40) + 15 : Math.floor(Math.random() * 5) + 1,
        type,
        attackType,
        endpoint: randomEndpoint(),
        userAgent: randomUserAgent(isAttack),
        country: randomCountry(),
        status: isBlocked ? 'Blocked' : isAttack ? 'Suspicious' : 'Allowed',
        threatLevel: isAttack ? (attackType === 'Botnet Attack' ? 'Critical' : 'High') : 'Low',
        timestamp: new Date(now.getTime() + i * 20).toISOString(),
      };
      newLogs.push(log);
    }

    this.logs = [...newLogs, ...this.logs].slice(0, 500);
    const addedCount = newLogs.reduce((sum, l) => sum + l.requests, 0);
    this.simulationState.requestCount += addedCount;
    this.simulationState.running = true;
    this.simulationState.status = isAttack ? `${attackType} Active` : 'Normal Traffic Generating';
    this.simulationState.logs = this.logs.slice(0, 50);

    // Broadcast to live listeners
    this.broadcast('traffic-update', {
      logs: newLogs.slice(0, 20),
      totalRequests: this.simulationState.requestCount,
      status: this.simulationState.status,
    });

    if (isAttack) {
      const notification = {
        _id: `notif_${Date.now()}`,
        type: 'Attack Detected',
        message: `${attackType} detected from ${baseIp} - ${numRequests} requests`,
        severity: attackType === 'Botnet Attack' ? 'Critical' : 'High',
        read: false,
        createdAt: new Date().toISOString(),
      };
      this.notifications.unshift(notification);
      this.broadcast('notification', notification);
      this.broadcast('attack-detected', { attackType, ip: baseIp, count: numRequests });
    }

    this.broadcast('dashboard-update', this.getDashboardStats());

    return {
      message: isAttack ? 'Attack traffic generated' : 'Normal traffic generated',
      logs: newLogs,
      state: this.simulationState,
    };
  }

  stopSimulation() {
    this.simulationState.running = false;
    this.simulationState.status = 'Idle';
    this.broadcast('traffic-update', {
      totalRequests: this.simulationState.requestCount,
      status: 'Idle',
      logs: [],
    });
    return { message: 'Simulation stopped', state: this.simulationState };
  }

  getDashboardStats() {
    const totalRequests = this.simulationState.requestCount;
    const blockedRequests = this.logs.filter((l) => l.status === 'Blocked').reduce((s, l) => s + l.requests, 0);
    const attackAttempts = this.logs.filter((l) => l.type !== 'Normal').reduce((s, l) => s + l.requests, 0);
    const hasAttacks = attackAttempts > 50;

    const hourlyData = [];
    const currentHour = new Date().getHours();
    for (let i = 11; i >= 0; i--) {
      const h = (currentHour - i + 24) % 24;
      hourlyData.push({
        hour: `${h.toString().padStart(2, '0')}:00`,
        requests: Math.floor(Math.random() * 120) + 80,
        attacks: hasAttacks ? Math.floor(Math.random() * 40) + 5 : Math.floor(Math.random() * 5),
        blocked: Math.floor(Math.random() * 15),
      });
    }

    const threatScore = Math.min(Math.round((attackAttempts / Math.max(totalRequests, 1)) * 100 + (hasAttacks ? 45 : 12)), 100);
    const threatLevel = threatScore >= 80 ? 'Critical' : threatScore >= 60 ? 'High' : threatScore >= 30 ? 'Medium' : 'Low';

    return {
      totalRequests,
      blockedRequests,
      attackAttempts,
      activeUsers: 14,
      blockedIps: this.blockedIps.length,
      threatLevel,
      threatScore,
      status: hasAttacks ? 'DDoS ATTACK DETECTED' : 'SAFE',
      recentActivity: this.logs.slice(0, 10),
      hourlyData,
      analysis: this.getDetectionStatus(),
    };
  }

  getDetectionStatus() {
    const attackLogs = this.logs.filter((l) => l.type !== 'Normal');
    const attackDetected = attackLogs.length > 5;
    const uniqueIps = new Set(this.logs.map((l) => l.ip)).size;
    const totalReq = this.logs.reduce((s, l) => s + l.requests, 0);

    const ipCounts = {};
    this.logs.forEach((l) => {
      ipCounts[l.ip] = (ipCounts[l.ip] || 0) + l.requests;
    });

    const detections = [];
    if (attackDetected) {
      detections.push({ rule: 'Traffic Spikes', severity: 'Critical' });
      detections.push({ rule: 'High Request Rate', severity: 'High' });
      detections.push({ rule: 'Same IP Repeated Requests', severity: 'High', ip: '185.220.101.5' });
    } else {
      detections.push({ rule: 'Normal Baseline Traffic', severity: 'Low' });
    }

    const threatScore = attackDetected ? 85 : 18;
    return {
      status: attackDetected ? 'DDoS ATTACK DETECTED' : 'SAFE',
      attackDetected,
      threatLevel: attackDetected ? 'Critical' : 'Low',
      threatScore,
      detections,
      metrics: {
        totalRequests: totalReq,
        blockedCount: this.logs.filter((l) => l.status === 'Blocked').length,
        attackCount: attackLogs.length,
        uniqueIps,
        avgRequestsPerIp: Math.round(totalReq / Math.max(uniqueIps, 1)),
      },
      ipAnalysis: Object.entries(ipCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([ip, count]) => ({ ip, count })),
    };
  }

  getAnalytics() {
    const normal = this.logs.filter((l) => l.type === 'Normal').length;
    const suspicious = this.logs.filter((l) => l.status === 'Suspicious').length;
    const blocked = this.logs.filter((l) => l.status === 'Blocked').length;

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const dailyAttacks = days.map((day) => ({
      _id: day,
      count: Math.floor(Math.random() * 45) + 5,
    }));

    const trafficGrowth = days.map((day) => ({
      _id: day,
      requests: Math.floor(Math.random() * 800) + 1200,
    }));

    return {
      trafficDistribution: { normal: normal || 40, suspicious: suspicious || 15, blocked: blocked || 8 },
      mostTargetedEndpoint: { endpoint: '/api/login', count: 486 },
      mostFrequentAttacker: { ip: '185.220.101.5', count: 724 },
      averageTraffic: '2.4k req/min',
      dailyAttacks,
      trafficGrowth,
    };
  }

  getReportData() {
    const totalRequests = this.simulationState.requestCount;
    const attackCount = this.logs.filter((l) => l.type !== 'Normal').length;
    const blockedRequests = this.logs.filter((l) => l.status === 'Blocked').length;

    return {
      generatedAt: new Date().toISOString(),
      date: new Date().toLocaleDateString(),
      totalRequests,
      attackCount,
      blockedRequests,
      peakTraffic: 480,
      blockedIps: this.blockedIps.length,
      attacksByType: [
        { _id: 'HTTP Flood', count: 42 },
        { _id: 'SYN Flood', count: 28 },
        { _id: 'UDP Flood', count: 14 },
        { _id: 'Botnet Attack', count: 8 },
      ],
      topAttackingIps: [
        { _id: '185.220.101.5', count: 120 },
        { _id: '45.154.255.88', count: 85 },
        { _id: '194.26.29.112', count: 64 },
      ],
    };
  }

  generateCsv() {
    let csv = 'Timestamp,IP Address,Requests,Type,Attack Type,Endpoint,Country,Status,Threat Level\n';
    this.logs.forEach((l) => {
      csv += `"${l.timestamp}","${l.ip}",${l.requests},"${l.type}","${l.attackType}","${l.endpoint}","${l.country}","${l.status}","${l.threatLevel}"\n`;
    });
    return csv;
  }
}

export const mockEngine = new MockEngine();
export default mockEngine;
