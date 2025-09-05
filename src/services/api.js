const BASE_URL = '/api/api';

class StarWarsAPI {
  async fetchWithTimeout(url, options = {}) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
        // Disable SSL verification for development
        mode: 'cors',
        credentials: 'omit',
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      clearTimeout(timeoutId);
      if (error.name === 'AbortError') {
        throw new Error('Request timeout');
      }
      throw error;
    }
  }

  // Get characters list with optional search
  async getCharacters(search = '', page = 1) {
    const searchParam = search ? `&search=${encodeURIComponent(search)}` : '';
    const url = `${BASE_URL}/people/?page=${page}${searchParam}`;
    return this.fetchWithTimeout(url);
  }

  // Get character by ID
  async getCharacter(id) {
    const url = `${BASE_URL}/people/${id}/`;
    return this.fetchWithTimeout(url);
  }

  // Get vehicle by ID
  async getVehicle(id) {
    const url = `${BASE_URL}/vehicles/${id}/`;
    return this.fetchWithTimeout(url);
  }

  // Get multiple vehicles by IDs
  async getVehicles(vehicleIds) {
    if (!vehicleIds || vehicleIds.length === 0) return [];

    const vehiclePromises = vehicleIds.map(id => this.getVehicle(id));
    return Promise.allSettled(vehiclePromises);
  }

  // Get all vehicles with pagination
  async getAllVehicles() {
    const allVehicles = [];
    let nextUrl = `${BASE_URL}/vehicles/?page=1`;

    while (nextUrl) {
      try {
        const response = await this.fetchWithTimeout(nextUrl);
        allVehicles.push(...response.results);
        nextUrl = response.next ? response.next.replace('https://swapi.dev', '/api') : null;
      } catch (error) {
        console.error('Error fetching vehicles page:', error);
        break;
      }
    }

    return allVehicles;
  }
}

export const starWarsAPI = new StarWarsAPI();
export default starWarsAPI;
