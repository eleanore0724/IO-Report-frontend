// src/api/authApi.js
export const loginUser = async (username, password) => {
    const response = await fetch('http://localhost:8080/auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
        throw new Error('帳號或密碼錯誤');
    }

    const data = await response.json();
    
    // 登入成功後，將 token 和 role 存在 localStorage 中
    localStorage.setItem('token', data.token);
    localStorage.setItem('role', data.role);
    
    return data;
};

export const logoutUser = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
};