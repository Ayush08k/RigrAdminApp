/**
 * RIGR Client API Service
 * Connects the mobile frontend to the Node.js Express backend.
 */

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000';

class ApiService {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(options.headers || {}),
    };

    try {
      const response = await fetch(url, { ...options, headers });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || `Request failed with status ${response.status}`);
      }
      return data as T;
    } catch (error: any) {
      console.warn(`[API] ${options.method || 'GET'} ${endpoint} failed:`, error.message);
      throw error;
    }
  }

  // Auth Endpoints
  async login(email: string, password: string) {
    return this.request<{ success: boolean; owner: any; token: string }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async loginWithGoogle() {
    return this.request<{ success: boolean; owner: any; token: string }>('/api/auth/google', {
      method: 'POST',
    });
  }

  async requestPasswordResetOtp(email: string) {
    return this.request<{ success: boolean; message: string; cooldownSeconds: number; simulatedOtp?: string }>(
      '/api/auth/forgot-password/otp',
      {
        method: 'POST',
        body: JSON.stringify({ email }),
      }
    );
  }

  async verifyPasswordResetOtp(email: string, otp: string, newPassword: string) {
    return this.request<{ success: boolean; message: string }>('/api/auth/forgot-password/verify', {
      method: 'POST',
      body: JSON.stringify({ email, otp, newPassword }),
    });
  }

  // Equipment Endpoints
  async getEquipment() {
    return this.request<{ success: boolean; equipment: any[] }>('/api/equipment');
  }

  async addEquipment(machineData: any) {
    return this.request<{ success: boolean; machine: any }>('/api/equipment', {
      method: 'POST',
      body: JSON.stringify(machineData),
    });
  }

  async updateEquipmentStatus(id: string, status: string) {
    return this.request<{ success: boolean; newStatus: string }>(`/api/equipment/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  }

  // Orders Endpoints
  async getOrders() {
    return this.request<{ success: boolean; orders: any[] }>('/api/orders');
  }

  async updateOrderMilestone(orderId: string, milestone: string) {
    return this.request<{ success: boolean; newMilestone: string }>(`/api/orders/${orderId}/milestone`, {
      method: 'PATCH',
      body: JSON.stringify({ milestone }),
    });
  }

  // Community Endpoints
  async getPosts() {
    return this.request<{ success: boolean; posts: any[] }>('/api/community/posts');
  }

  async createPost(postData: { title: string; content: string; category: string; authorAlias: string }) {
    return this.request<{ success: boolean; post: any }>('/api/community/posts', {
      method: 'POST',
      body: JSON.stringify(postData),
    });
  }

  // Parking Endpoints
  async getParkingYards() {
    return this.request<{ success: boolean; yards: any[] }>('/api/parking/yards');
  }

  async checkInToParking(data: { equipmentId: string; equipmentTitle: string; yardName: string; city: string }) {
    return this.request<{ success: boolean; record: any }>('/api/parking/check-in', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async issueGatePass(recordId: string) {
    return this.request<{ success: boolean; gatePassNumber: string; validUntil: string }>('/api/parking/gate-pass', {
      method: 'POST',
      body: JSON.stringify({ recordId }),
    });
  }

  // Health Check
  async checkHealth() {
    return this.request<{ status: string; database: { type: string; mode: string } }>('/api/health');
  }
}

export const api = new ApiService();
export default api;
