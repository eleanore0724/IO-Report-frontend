import React from 'react';
import { fetchReport } from '../api/reportApi';

function Report() {

    const handleGenerateReport = async () => {
        console.log('產生報表被點擊了！');
        try {
            // 2. 呼叫 API 並順利接住回傳的 Blob
            const pdfOpen = await fetchReport();

            // 3. 在元件這裡處理開啟新分頁的邏輯
            const fileURL = URL.createObjectURL(pdfOpen);
            window.open(fileURL, '_blank');

        } catch (error) {
            // 4. 因為 api 那邊把錯誤丟出來了，這裡的 catch 就能正常運作
            console.error('發生錯誤:', error);
            alert('無法產生報表，請檢查後端是否正常運作！');
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>報表產生</h2>
            <button 
                onClick={handleGenerateReport} 
                style={{
                    padding: '10px 20px',
                    fontSize: '16px',
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer'
                }}
            >
                產生並檢視報表
            </button>
        </div>
    );
}

export default Report;