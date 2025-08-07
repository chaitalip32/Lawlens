import React from 'react';
import Layout from '../components/Layout';

const FIRSuccess = () => {
  return (
    <Layout>
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <h2 style={{ color: 'green' }}>FIR Submitted Successfully!</h2>
        <p>Thank you for filing. Your FIR has been recorded.</p>
      </div>
    </Layout>
  );
};

export default FIRSuccess;
