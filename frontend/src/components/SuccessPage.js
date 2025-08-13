import React from "react";

export default function SuccessPage({ fir }){
  const downloadPdf = () => {
    window.open(`/api/fir/${fir._id}/pdf`, "_blank");
  };

  return (
    <div>
      <h2>FIR Submitted Successfully</h2>
      <p className="small">Reference ID: <strong>{fir.firNumber}</strong></p>
      <p className="small">A confirmation email has been sent to your email address.</p>
      <div style={{marginTop:12}}>
        <button className="btn" onClick={downloadPdf}>Download FIR PDF</button>
      </div>
    </div>
  )
}
