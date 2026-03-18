export const uploadTxtFile = async (file) => {
  const token = localStorage.getItem('token');
  // 使用 FormData 來處理 multipart/form-data
  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await fetch('/api/upload', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}` // 放入 Token
        // 記住：這裡不要寫 'Content-Type'，讓瀏覽器自動處理 FormData
      },
      body: formData,
    });

    const data = await response.text(); 

    if (!response.ok) {
      throw new Error(data || '發生未知錯誤');
    }

    return data; // 成功時回傳訊息
  } catch (error) {
    throw error;
  }
};