import axios from 'axios';
import mockEngine from './mockEngine';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 4000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const isNetworkError = (err) => {
  return (
    !err.response ||
    err.code === 'ERR_NETWORK' ||
    err.code === 'ECONNREFUSED' ||
    err.message === 'Network Error' ||
    err.message?.includes('timeout')
  );
};

const safeCall = async (apiCall, fallback) => {
  try {
    return await apiCall();
  } catch (err) {
    if (isNetworkError(err)) {
      const fallbackData = typeof fallback === 'function' ? await fallback() : fallback;
      return { data: fallbackData, status: 200, statusText: 'OK (Mock/Fallback)' };
    }
    throw err;
  }
};

export const authAPI = {
  login: (data) =>
    safeCall(
      () => api.post('/auth/login', data),
      () => ({
        token: 'live-server-admin-token',
        user: {
          _id: 'u1',
          name: 'Security Admin',
          email: data.email || 'admin@gmail.com',
          role: 'admin',
        },
      })
    ),
  register: (data) =>
    safeCall(
      () => api.post('/auth/register', data),
      () => ({
        message: 'Registration successful',
        user: { ...data, _id: `u_${Date.now()}` },
      })
    ),
  getProfile: () =>
    safeCall(
      () => api.get('/auth/profile'),
      () => ({
        user: {
          _id: 'u1',
          name: 'Security Admin',
          email: 'admin@gmail.com',
          role: 'admin',
        },
      })
    ),
  getUsers: () => safeCall(() => api.get('/auth/users'), () => mockEngine.users),
  deleteUser: (id) =>
    safeCall(
      () => api.delete(`/auth/users/${id}`),
      () => {
        mockEngine.users = mockEngine.users.filter((u) => u._id !== id);
        return { message: 'User deleted' };
      }
    ),
};

export const trafficAPI = {
  getLogs: (params) =>
    safeCall(
      () => api.get('/traffic/logs', { params }),
      () => ({
        logs: mockEngine.logs.slice(0, params?.limit || 30),
        state: mockEngine.simulationState,
      })
    ),
  getState: () =>
    safeCall(
      () => api.get('/traffic/state'),
      () => mockEngine.simulationState
    ),
  simulateNormal: (data) =>
    safeCall(
      () => api.post('/traffic/normal', data),
      () => mockEngine.generateBatch({ ...data, isAttack: false, attackType: 'Normal Traffic' })
    ),
  simulateAttack: (data) =>
    safeCall(
      () => api.post('/traffic/attack', data),
      () => mockEngine.generateBatch({ ...data, isAttack: true, attackType: data?.attackType || 'HTTP Flood' })
    ),
  stop: () =>
    safeCall(
      () => api.post('/traffic/stop'),
      () => mockEngine.stopSimulation()
    ),
  getRateLimit: () =>
    safeCall(
      () => api.get('/traffic/rate-limit'),
      () => ({ limit: 100, allowed: 84, blocked: 16, remaining: 84 })
    ),
  clearLogs: () =>
    safeCall(
      () => api.delete('/traffic/logs'),
      () => {
        mockEngine.logs = [];
        mockEngine.simulationState.logs = [];
        return { message: 'Traffic logs cleared' };
      }
    ),
};

export const detectionAPI = {
  getStatus: () =>
    safeCall(
      () => api.get('/detection/status'),
      () => mockEngine.getDetectionStatus()
    ),
  analyze: (data) =>
    safeCall(
      () => api.post('/detection/analyze', data),
      () => mockEngine.getDetectionStatus()
    ),
};

export const protectionAPI = {
  getBlockedIps: () =>
    safeCall(
      () => api.get('/protection/blocked-ips'),
      () => mockEngine.blockedIps
    ),
  blockIp: (data) =>
    safeCall(
      () => api.post('/protection/block-ip', data),
      () => {
        const newEntry = {
          _id: `b_${Date.now()}`,
          ip: data.ip,
          reason: data.reason || 'Manual block',
          blockedAt: new Date().toISOString(),
        };
        mockEngine.blockedIps.unshift(newEntry);
        return newEntry;
      }
    ),
  unblockIp: (ip) =>
    safeCall(
      () => api.delete(`/protection/block-ip/${ip}`),
      () => {
        mockEngine.blockedIps = mockEngine.blockedIps.filter((b) => b.ip !== ip);
        return { message: 'IP unblocked' };
      }
    ),
  getFirewallRules: () =>
    safeCall(
      () => api.get('/protection/firewall'),
      () => mockEngine.firewallRules
    ),
  addFirewallRule: (data) =>
    safeCall(
      () => api.post('/protection/firewall', data),
      () => {
        const newRule = {
          _id: `f_${Date.now()}`,
          ...data,
          active: true,
          createdAt: new Date().toISOString(),
        };
        mockEngine.firewallRules.unshift(newRule);
        return newRule;
      }
    ),
  deleteFirewallRule: (id) =>
    safeCall(
      () => api.delete(`/protection/firewall/${id}`),
      () => {
        mockEngine.firewallRules = mockEngine.firewallRules.filter((r) => r._id !== id);
        return { message: 'Rule deleted' };
      }
    ),
  verifyCaptcha: (data) =>
    safeCall(
      () => api.post('/protection/captcha', data),
      () => ({ success: Number(data.answer) === Number(data.expected) })
    ),
};

export const dashboardAPI = {
  getStats: () =>
    safeCall(
      () => api.get('/dashboard'),
      () => mockEngine.getDashboardStats()
    ),
};

export const analyticsAPI = {
  getData: () =>
    safeCall(
      () => api.get('/analytics'),
      () => mockEngine.getAnalytics()
    ),
};

export const reportsAPI = {
  getData: () =>
    safeCall(
      () => api.get('/reports/data'),
      () => mockEngine.getReportData()
    ),
  getCsv: () =>
    safeCall(
      () => api.get('/reports/csv', { responseType: 'blob' }),
      () => new Blob([mockEngine.generateCsv()], { type: 'text/csv' })
    ),
  getNotifications: () =>
    safeCall(
      () => api.get('/reports/notifications'),
      () => mockEngine.notifications
    ),
  markRead: (id) =>
    safeCall(
      () => api.patch(`/reports/notifications/${id}/read`),
      () => {
        const n = mockEngine.notifications.find((x) => x._id === id);
        if (n) n.read = true;
        return { message: 'Marked read' };
      }
    ),
  clearNotifications: () =>
    safeCall(
      () => api.delete('/reports/notifications'),
      () => {
        mockEngine.notifications = [];
        return { message: 'Notifications cleared' };
      }
    ),
};

export default api;
