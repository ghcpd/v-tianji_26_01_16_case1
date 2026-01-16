import React from 'react';

function LegacyButton({ onClick, children, variant = 'primary' }) {
  const styles = {
    padding: '8px 16px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    backgroundColor: variant === 'primary' ? '#1976d2' : '#f5f5f5',
    color: variant === 'primary' ? 'white' : '#333',
  };

  return (
    <button style={styles} onClick={onClick}>
      {children}
    </button>
  );
}

export default LegacyButton;
