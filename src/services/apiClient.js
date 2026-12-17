export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1'
).replace(/\/+$/, '');

export async function checkBackendConnection() {
  try {
    const response = await fetch(API_BASE_URL + '/health', {
      method: 'GET',
      credentials: 'include',
    });
    console.log(
      `[BlogSphere] Frontend connected to Backend at ${API_BASE_URL} (status: ${response.status})`
    );
    return true;
  } catch (error) {
    console.error(
      `[BlogSphere] Failed to connect to Backend at ${API_BASE_URL}:`,
      error
    );
    return false;
  }
}
