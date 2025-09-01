import React, { useState, useEffect } from 'react';

import QRCodeForm from "./components/QRCodeForm";
import QRCodeList from "./components/QRCodeList";

import "./App.css";

function App(){
  const [qrCodes, setQrCodes] = useState([]);
  
  const fetchQrCodes = async()=>{
    try{
      const res = await fetch("http://localhost:5000/api/qrcode/all");
      const data = await res.json();
      setQrCodes(data);
    } catch(error){
      console.error("Error fetching QR Codes:",error);
    }
  };

  useEffect(()=>{
    fetchQrCodes();
  }, []);

  return(
    <div className='app-container'>
      <h1 className='title'>QR Code Generator</h1>
      <QRCodeForm onQrGenerated={fetchQrCodes}/>
      <QRCodeList qrCodes={qrCodes}/>
    </div>
  );
}

export default App;
