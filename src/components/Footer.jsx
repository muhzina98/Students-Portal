import React from 'react';

export default function Footer() {
  return (
    <footer
      style={{
        padding: '10px 16px',
        background: '#f0f0f0',
        textAlign: 'center',
        fontSize: 12,
        marginTop: '100px' 
      }}
    >
      © {new Date().getFullYear()} Dummy Footer
    </footer>
  );
}
