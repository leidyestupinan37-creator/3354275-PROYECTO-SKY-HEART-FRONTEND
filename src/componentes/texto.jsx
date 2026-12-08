import React from 'react';

export const Texto = ({ variant = 'body', children, className = '', ...props }) => {
  const getTag = () => {
    switch (variant) {
      case 'h1': return 'h1';
      case 'h2': return 'h2';
      case 'h3': return 'h3';
      case 'small': return 'small';
      case 'button': return 'span';
      default: return 'p';
    }
  };

  const Component = getTag();

  const styles = {
    base: {
      fontFamily: "'Inter', sans-serif",
      margin: 0,
    },
    body: {
      fontSize: '18px',
      fontWeight: '700',
      lineHeight: '1.6',
    },
    h1: {
      fontSize: '48px',
      fontWeight: '700',
      letterSpacing: '-1px',
      lineHeight: '1.2',
    },
    h2: {
      fontSize: '36px',
      fontWeight: '700',
      lineHeight: '1.3',
    },
    h3: {
      fontSize: '28px',
      fontWeight: '700',
      lineHeight: '1.3',
    },
    small: {
      fontSize: '16px',
      fontWeight: '400', // Sin negrita
    },
    button: {
      fontSize: '16px',
      fontWeight: '700',
    }
  };

  const variantStyle = styles[variant] || styles.body;
  const combinedStyle = { ...styles.base, ...variantStyle };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
      ` }} />

      <Component style={combinedStyle} className={className} {...props}>
        {children}
      </Component>
    </>
  );
};