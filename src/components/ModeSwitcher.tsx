interface ModeSwitcherProps {
  mode: 'dev' | 'exec';
  onModeChange: (mode: 'dev' | 'exec') => void;
}

const ModeSwitcher = ({ mode, onModeChange }: ModeSwitcherProps) => {
  return (
    <div
      style={{
        position: 'fixed',
        left: '20px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        padding: '8px',
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        borderRadius: '12px',
        border: '1px solid #475569',
        backdropFilter: 'blur(10px)',
      }}
    >
      <button
        onClick={() => onModeChange('dev')}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '44px',
          height: '44px',
          borderRadius: '8px',
          border: 'none',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          backgroundColor: mode === 'dev' ? '#10b981' : 'transparent',
          color: mode === 'dev' ? '#0f172a' : '#64748b',
        }}
        title="Developer Mode"
        className="hover:bg-[#1e293b]"
      >
        <i className="fas fa-code" style={{ fontSize: '18px' }} />
      </button>
      
      <button
        onClick={() => onModeChange('exec')}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '44px',
          height: '44px',
          borderRadius: '8px',
          border: 'none',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          backgroundColor: mode === 'exec' ? '#10b981' : 'transparent',
          color: mode === 'exec' ? '#0f172a' : '#64748b',
        }}
        title="Executive Mode"
        className="hover:bg-[#1e293b]"
      >
        <i className="fas fa-briefcase" style={{ fontSize: '18px' }} />
      </button>
    </div>
  );
};

export default ModeSwitcher;
