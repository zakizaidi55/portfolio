const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer style={{ backgroundColor: '#0f172a', padding: '32px 0', textAlign: 'center', borderTop: '1px solid #475569' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', paddingLeft: '32px', paddingRight: '32px' }}>
        <p style={{ color: '#94a3b8', fontSize: '15px', marginBottom: '8px' }}>&copy; {currentYear} Zaki Zaidi. All rights reserved.</p>
        <p style={{ color: '#64748b', fontSize: '14px' }}>Built with passion and code</p>
      </div>
    </footer>
  );
};

export default Footer;
