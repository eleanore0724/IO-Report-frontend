import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar, Container, Button } from 'react-bootstrap';
import TxtFileUpload from './components/TxtFileUpload';
import DvdList from './components/DvdList';
import Report from './components/Report';
import Login from './components/Login';
import { logoutUser } from './api/authApi';

function App() {
  // 建立一個狀態，用來通知 DvdList 該更新了
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState('');

  // 當上傳成功時呼叫這個函式，讓數字 +1
  const handleUploadSuccess = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  // 畫面初次載入時，檢查是否有登入紀錄
  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    if (token) {
      setIsAuthenticated(true);
      setUserRole(role);
    }
  }, []);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setUserRole(localStorage.getItem('role')); // 更新目前的角色
  };

  const handleLogout = () => {
    logoutUser();
    setIsAuthenticated(false);
    setUserRole('');
  };

  // 如果尚未登入，只顯示登入畫面
  if (!isAuthenticated) {
    return (
      <div style={{ backgroundColor: '#f4f7f6', minHeight: '100vh', paddingTop: '50px' }}>
        <Login onLoginSuccess={handleLoginSuccess} />
      </div>
    );
  }

  return (
    
   <div className="App" style={{ backgroundColor: '#f4f7f6', minHeight: '100vh', paddingBottom: '50px' }}>
      
      {/* 導覽列與登出按鈕 */}
      <Navbar bg="dark" variant="dark" className="mb-4">
        <Container>
          <Navbar.Brand>DVD 管理系統</Navbar.Brand>
          <Navbar.Text className="me-3">
            目前權限：{userRole}
          </Navbar.Text>
          <Button variant="outline-light" size="sm" onClick={handleLogout}>
            登出
          </Button>
        </Container>
      </Navbar>

      {/* 權限控制：只有 ADMIN (B帳號) 才能看到報表與上傳功能 */}
      {userRole === 'ADMIN' && (
        <>
          <div className="d-flex justify-content-center pt-2">
            <Report />
          </div>
          <div className="mb-5 pt-4">
            <TxtFileUpload onUploadSuccess={handleUploadSuccess} />
          </div>
        </>
      )}
      
      {/* 所有登入者 (A 與 B 帳號) 都可以看到列表 */}
      <DvdList refreshTrigger={refreshTrigger}/>
    </div>

    
  );
}

export default App;
