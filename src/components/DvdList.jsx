// src/components/DvdList.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { Container, Card, Table, Pagination, Alert, Spinner} from 'react-bootstrap';
import { getDvds } from '../api/getDvdApi';

const DvdList = ({ refreshTrigger }) => {
  const [dvds, setDvds] = useState([]); // dvdList
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const limit = 20; 
  const [currentPage, setCurrentPage] = useState(1);

  // 取得資料的函式
  const loadDvds = useCallback(async (page) => {
    setIsLoading(true);
    setError('');
    
    // 計算 offset：(目前頁碼 - 1) * 每頁筆數
    const offset = (page - 1) * limit;

    try {
      const data = await getDvds(limit, offset);
      console.log("API 回傳的資料結構:", data);
      if (data) {
        setDvds(data.dvdList || []); 
        setTotal(data.total || 0);
      } else {
        setDvds([]);
        setTotal(0);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [limit]);


  // 計算總頁數
  const totalPages = Math.ceil(total / limit);

  // 處理頁碼切換
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // currentPage 改變，或是 refreshTrigger 改變時，都會執行 loadDvds
  useEffect(() => {
    loadDvds(currentPage);
  }, [currentPage, loadDvds, refreshTrigger]); 

  return (
    <Container className="mt-5 d-flex justify-content-center">
      <Card style={{ width: '100%', maxWidth: '800px' }} className="shadow-sm border-0">
        <Card.Body>
          <Card.Title className="mb-4 text-center">DVD 影片庫存列表</Card.Title>

          {error && <Alert variant="danger">{error}</Alert>}

          {isLoading ? (
            <div className="text-center my-5">
              <Spinner animation="border" variant="secondary" />
              <p className="mt-2 text-muted">資料載入中...</p>
            </div>
          ) : dvds.length === 0 ? (
            <Alert variant="info" className="text-center">目前沒有任何 DVD 資料</Alert>
          ) : (
            <>
              <Table responsive hover className="mt-3">
                <thead style={{ backgroundColor: '#f8f9fa' }}>
                  <tr>
                    <th>ID</th>
                    <th>標題 (Title)</th>
                    <th>年份 (Year)</th>
                    <th>類型 (Genre)</th>
                  </tr>
                </thead>
                <tbody>
                  {dvds.map((dvd, index) => (
                    <tr key={dvd.id || index}>
                      <td>{dvd.id}</td>
                      <td>{dvd.title}</td>
                      <td>{dvd.year}</td>
                      <td>{dvd.genre}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              {/* 分頁按鈕區塊 */}
              {totalPages > 1 && (
                <div className="d-flex justify-content-center mt-4">
                  <Pagination>
                    <Pagination.Prev 
                      onClick={() => handlePageChange(currentPage - 1)} 
                      disabled={currentPage === 1} 
                    />
                    
                    {[...Array(totalPages)].map((_, i) => (
                      <Pagination.Item 
                        key={i + 1} 
                        active={i + 1 === currentPage}
                        onClick={() => handlePageChange(i + 1)}
                      >
                        {i + 1}
                      </Pagination.Item>
                    ))}

                    <Pagination.Next 
                      onClick={() => handlePageChange(currentPage + 1)} 
                      disabled={currentPage === totalPages} 
                    />
                  </Pagination>
                </div>
              )}
              <div className="text-center text-muted small mt-2">
                共 {total} 筆資料
              </div>
            </>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default DvdList;