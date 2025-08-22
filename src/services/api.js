class ApiService {
  constructor() {
    this.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    this.token = localStorage.getItem('token');
  }

  // Set authorization token
  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  // Get authorization headers
  getHeaders(includeAuth = true) {
    const headers = {
      'Content-Type': 'application/json',
    };

    if (includeAuth && this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    return headers;
  }

  // Generic fetch wrapper
  async fetchWithErrorHandling(url, options = {}) {
    try {
      const response = await fetch(`${this.baseURL}${url}`, {
        ...options,
        headers: {
          ...this.getHeaders(options.auth !== false),
          ...options.headers,
        },
      });

      // Handle different response types
      let data;
      const contentType = response.headers.get('content-type');
      
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      if (!response.ok) {
        // Handle different error types
        if (response.status === 401) {
          // Token expired or invalid
          this.setToken(null);
          window.location.href = '/auth';
          throw new Error('Session expired. Please login again.');
        }
        
        throw new Error(data.error || data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('Network error. Please check your connection.');
      }
      throw error;
    }
  }

  // Authentication methods
  async signup(email, password) {
    const data = await this.fetchWithErrorHandling('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
      auth: false,
    });
    
    if (data.token) {
      this.setToken(data.token);
    }
    
    return data;
  }

  async login(email, password) {
    const data = await this.fetchWithErrorHandling('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
      auth: false,
    });
    
    if (data.token) {
      this.setToken(data.token);
    }
    
    return data;
  }

  // Task methods
  async getTasks() {
    return await this.fetchWithErrorHandling('/tasks');
  }

  async createTask(title, description = '') {
    return await this.fetchWithErrorHandling('/tasks', {
      method: 'POST',
      body: JSON.stringify({ title, description }),
    });
  }

  async updateTask(id, updates) {
    return await this.fetchWithErrorHandling(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteTask(id) {
    return await this.fetchWithErrorHandling(`/tasks/${id}`, {
      method: 'DELETE',
    });
  }

  // Utility methods
  logout() {
    this.setToken(null);
    localStorage.removeItem('user');
  }

  isAuthenticated() {
    return !!this.token;
  }
}

// Create and export a singleton instance
const apiService = new ApiService();
export default apiService;
