
export const getDvds = async (limit = 20, offset = 0) => {
  const token = localStorage.getItem('token');
  try {
    const response = await fetch(`/api/dvds?limit=${limit}&offset=${offset}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}` 
      }
    });

    if (response.status === 204) {
      return null;
    }

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || '讀取 DVD 資料失敗');
    }

    const data = await response.json();
    return data; 
  } catch (error) {
    throw error;
  }
};