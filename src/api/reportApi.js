export const fetchReport = async () => {
    const token = localStorage.getItem('token'); 

    const response = await fetch('http://localhost:8080/api/generate', {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}` 
        }
    });

    if (!response.ok) {
        throw new Error('報表產生失敗'); 
    }

    // 先將回傳結果解析為 JSON
    const data = await response.json(); 
    const base64String = data.fileContentBase64;

    // 將 Base64 字串轉換回二進位格式 (atob 解碼)
    const byteCharacters = atob(base64String);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);

    return new Blob([byteArray], { type: 'application/pdf' });
};