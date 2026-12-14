import { io } from 'socket.io-client';
import mockEngine from './mockEngine';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

class HybridSocket {
  constructor() {
    this.listeners = {};
    this.realSocket = null;
    this.initRealSocket();
    mockEngine.setMockSocket(this);
  }

  initRealSocket() {
    try {
      this.realSocket = io(SOCKET_URL, {
        transports: ['websocket', 'polling'],
        timeout: 3000,
        reconnectionAttempts: 2,
      });

      this.realSocket.on('connect_error', () => {
        // Backend offline - graceful fallback to local events
      });

      // Forward real socket events to local listeners if received
      const forwardEvents = ['traffic-update', 'dashboard-update', 'attack-detected', 'notification'];
      forwardEvents.forEach((evt) => {
        this.realSocket.on(evt, (data) => {
          this.emitLocal(evt, data);
        });
      });
    } catch {
      // Ignore network errors in static mode
    }
  }

  on(event, callback) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(callback);
    return this;
  }

  off(event, callback) {
    if (!this.listeners[event]) return this;
    if (callback) {
      this.listeners[event] = this.listeners[event].filter((cb) => cb !== callback);
    } else {
      delete this.listeners[event];
    }
    return this;
  }

  emitLocal(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach((cb) => {
        try {
          cb(data);
        } catch {
          // ignore
        }
      });
    }
  }

  emit(event, data) {
    // If subscribing to dashboard, provide immediate stats in offline mode
    if (event === 'subscribe-dashboard') {
      setTimeout(() => {
        this.emitLocal('dashboard-update', mockEngine.getDashboardStats());
      }, 50);
    }

    if (this.realSocket && this.realSocket.connected) {
      this.realSocket.emit(event, data);
    }
    return this;
  }

  disconnect() {
    if (this.realSocket) {
      this.realSocket.disconnect();
    }
    this.listeners = {};
  }
}

let socketInstance = null;

export const getSocket = () => {
  if (!socketInstance) {
    socketInstance = new HybridSocket();
  }
  return socketInstance;
};

export const disconnectSocket = () => {
  if (socketInstance) {
    socketInstance.disconnect();
    socketInstance = null;
  }
};

export default getSocket;
