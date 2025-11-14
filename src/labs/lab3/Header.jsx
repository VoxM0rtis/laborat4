// Компонент шапки страницы
import React from 'react';

function Header() {
  return (
    <header style={{
      backgroundColor: 'var(--header-bg)',
      color: 'var(--header-text)',
      padding: '12px 220px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{ fontWeight: 700 }}>Лабораторные работы</div>
    </header>
  );
}

export default Header;
