import React from 'react';

function QRCodeList({ qrCodes }) {
    return(
        <div className='qr-list'>
            {qrCodes.length === 0 ? (
                <p>No QR Code generated yet.</p>
            ): (
                qrCodes.map((qr, index) => (
                    <div key={index} className='qr-card'>
                        <p>{qr.content}</p>
                        <img src={qr.qrCode} alt='QR Code' />
                    </div>
                ))
            )}
        </div>
    )
}

export default QRCodeList;
