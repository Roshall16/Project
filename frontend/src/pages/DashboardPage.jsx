import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, LogOut, CheckCircle, LayoutDashboard } from 'lucide-react';

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: user?.email || ''
  });
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="animate-fade-in" style={{ padding: '32px', maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
      {/* Header */}
      <header className="glass" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px', borderRadius: '16px', marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ padding: '8px', background: 'var(--primary)', borderRadius: '10px', color: 'white' }}>
            <LayoutDashboard size={20} />
          </div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>PracticeApp</h2>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.875rem', fontWeight: '600' }}>{user?.name}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user?.email}</div>
          </div>
          <button onClick={logout} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      <main>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '8px' }}>Welcome to Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage your personal information and account settings</p>
        </div>

        <div className="glass" style={{ padding: '40px', borderRadius: '24px', maxWidth: '600px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
            <div style={{ padding: '10px', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', borderRadius: '12px' }}>
              <User size={24} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Profile Information</h3>
          </div>

          <form onSubmit={handleSave}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div className="input-group">
                <label className="input-label">First Name</label>
                <input 
                  className="input-field" 
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  placeholder="John"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Last Name</label>
                <input 
                  className="input-field" 
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  placeholder="Doe"
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  className="input-field" 
                  style={{ paddingLeft: '48px' }}
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: '8px' }}>
              {isSaved ? <><CheckCircle size={18} /> Settings Saved</> : 'Update Profile'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
