import React, { useState } from 'react';

function QRCodeForm({ onQrGenerated}) {
    const [content, setContent] = useState("");

    const handleSubmit = async(e) =>{
        e.preventDefault();
        if (!content) return alert('Please enter some content');

        try{ 
            await fetch("http://localhost:5000/api/qrcode",{
                method: "POST",
                headers : {'Content-Type': "application/json"},
                body: JSON.stringify({ content: Text }),
            });
            setContent("");
            onQrGenerated(content);
            } catch(error){
                console.error("Error generating QR:", error);
        }
    };

    return(
        <form onSubmit={handleSubmit} className='qr-form'>
            <input
            type='text'
            placeholder='Enter text or URL'
            value={content}
            onChange={(e) => setContent(e.target.value)}
            />
            <button type='submit'>Generate</button>
        </form>
        
    );
}

export default QRCodeForm;
