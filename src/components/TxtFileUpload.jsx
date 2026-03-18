import React, { useState, useRef } from 'react';
import { Container, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { uploadTxtFile } from '../api/uploadApi';

const TxtFileUpload = ({ onUploadSuccess }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [isUploading, setIsUploading] = useState(false);
  
  const fileInputRef = useRef(null);  // 用來在成功後清空

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    
    if (!file) {
      setSelectedFile(null);
      return;
    }

    // 驗證副檔名
    if (file.type !== 'text/plain' && !file.name.endsWith('.txt')) {
      setMessage({ type: 'danger', text: '格式錯誤：請選擇 .txt 文字檔' });
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = ''; // 清空input畫面
      return;
    }

    setSelectedFile(file);
    setMessage({ type: '', text: '' }); // 清除先前的訊息
  };

  // 處理上傳按鈕點擊
  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage({ type: 'warning', text: '請先選擇要上傳的檔案' });
      return;
    }

    setIsUploading(true);
    setMessage({ type: '', text: '' }); // 清空訊息狀態

    try {
      const responseMsg = await uploadTxtFile(selectedFile);
      setMessage({ type: 'success', text: responseMsg });
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = ''; // 畫面上檔名清空


      if (onUploadSuccess) {
        onUploadSuccess(); 
      }
      
    } catch (error) {
      setMessage({ type: 'danger', text: error.message });
    } finally {
      setIsUploading(false);
    }
  };


  return (
    <Container className="mt-5 d-flex justify-content-center">
      <Card style={{ width: '100%', maxWidth: '500px' }} className="shadow-sm border-0">
        <Card.Body>
          <Card.Title className="mb-4 text-center">資料上傳</Card.Title>
          
          <Form.Group controlId="formFile" className="mb-3">
            <Form.Label>請選擇 .txt 檔案</Form.Label>
            <Form.Control 
              type="file" 
              accept=".txt, text/plain" 
              onChange={handleFileChange}
              ref={fileInputRef}
              disabled={isUploading}
            />
          </Form.Group>

          {message.text && (
            <Alert variant={message.type} className="mt-3">
              {message.text}
            </Alert>
          )}

          <div className="d-grid mt-4">
            <Button 
              variant="primary" 
              onClick={handleUpload} 
              disabled={!selectedFile || isUploading}
              style={{ backgroundColor: '#b5c7d3', borderColor: '#b5c7d3', color: '#333' }} 
            >
              {isUploading ? (
                <>
                  <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" className="me-2" />
                  上傳處理中...
                </>
              ) : (
                '確認上傳'
              )}
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default TxtFileUpload;