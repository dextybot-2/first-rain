import { useState } from 'react';
import { User, MapPin, Settings, Plus, Trash2 } from 'lucide-react';
import { useUserProfile } from '../context/UserProfileContext';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { profile, updateProfile, addAddress, deleteAddress, setDefaultAddress } = useUserProfile();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addressForm, setAddressForm] = useState({
    name: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    phone: ''
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    updateProfile({
      firstName: e.target.firstName.value,
      lastName: e.target.lastName.value,
      email: e.target.email.value,
      phone: e.target.phone.value
    });
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    addAddress(addressForm);
    setAddressForm({ name: '', address: '', city: '', state: '', zip: '', phone: '' });
    setShowAddressForm(false);
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar">{profile.firstName ? profile.firstName[0].toUpperCase() : 'U'}</div>
        <div className="profile-info">
          <h1>{profile.firstName || 'User'} {profile.lastName || ''}</h1>
          <p>{user?.email || 'user@example.com'}</p>
        </div>
      </div>

      <div className="profile-grid">
        <div className="profile-sidebar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <div
                key={tab.id}
                className={`profile-nav-item ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={20} />
                <span>{tab.label}</span>
              </div>
            );
          })}
        </div>

        <div className="profile-content">
          {activeTab === 'profile' && (
            <>
              <h2>Personal Information</h2>
              <form onSubmit={handleProfileUpdate}>
                <div className="form-grid">
                  <div className="form-group">
                    <label>First Name</label>
                    <input type="text" name="firstName" defaultValue={profile.firstName} />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input type="text" name="lastName" defaultValue={profile.lastName} />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" name="email" defaultValue={profile.email} />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input type="tel" name="phone" defaultValue={profile.phone} />
                  </div>
                </div>
                <button type="submit" className="shop-btn" style={{ marginTop: '20px' }}>Save Changes</button>
              </form>
            </>
          )}

          {activeTab === 'addresses' && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                <h2>My Addresses</h2>
                <button className="shop-btn" onClick={() => setShowAddressForm(true)}>
                  <Plus size={18} /> Add Address
                </button>
              </div>

              {showAddressForm && (
                <form onSubmit={handleAddAddress} className="review-form" style={{ marginBottom: '25px' }}>
                  <h3>New Address</h3>
                  <div className="form-grid">
                    <div className="form-group full-width">
                      <label>Full Name</label>
                      <input type="text" value={addressForm.name} onChange={(e) => setAddressForm({ ...addressForm, name: e.target.value })} required />
                    </div>
                    <div className="form-group full-width">
                      <label>Address</label>
                      <input type="text" value={addressForm.address} onChange={(e) => setAddressForm({ ...addressForm, address: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label>City</label>
                      <input type="text" value={addressForm.city} onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label>State</label>
                      <input type="text" value={addressForm.state} onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label>PIN Code</label>
                      <input type="text" value={addressForm.zip} onChange={(e) => setAddressForm({ ...addressForm, zip: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label>Phone</label>
                      <input type="tel" value={addressForm.phone} onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })} required />
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                    <button type="submit" className="shop-btn">Save Address</button>
                    <button type="button" className="address-btn secondary" onClick={() => setShowAddressForm(false)}>Cancel</button>
                  </div>
                </form>
              )}

              {profile.addresses.length === 0 && !showAddressForm && (
                <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '40px' }}>No addresses added yet.</p>
              )}

              {profile.addresses.map((addr) => (
                <div key={addr.id} className={`address-card ${profile.defaultAddress === addr.id ? 'default' : ''}`}>
                  {profile.defaultAddress === addr.id && (
                    <span style={{ background: 'var(--primary)', color: 'white', padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', position: 'absolute', top: '10px', right: '10px' }}>
                      Default
                    </span>
                  )}
                  <p style={{ fontWeight: '600' }}>{addr.name}</p>
                  <p style={{ color: 'var(--text-secondary)', marginTop: '5px' }}>{addr.address}</p>
                  <p style={{ color: 'var(--text-secondary)' }}>{addr.city}, {addr.state} - {addr.zip}</p>
                  <p style={{ color: 'var(--text-secondary)' }}>Phone: {addr.phone}</p>
                  <div className="address-actions">
                    {profile.defaultAddress !== addr.id && (
                      <button className="address-btn primary" onClick={() => setDefaultAddress(addr.id)}>Set Default</button>
                    )}
                    <button className="address-btn secondary" onClick={() => deleteAddress(addr.id)}>
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}

          {activeTab === 'settings' && (
            <>
              <h2>Account Settings</h2>
              <div className="address-card">
                <h3>Email Notifications</h3>
                <p style={{ color: 'var(--text-secondary)', marginTop: '10px' }}>Receive order updates and promotional emails</p>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '15px' }}>
                  <input type="checkbox" defaultChecked />
                  <span>Order confirmations</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                  <input type="checkbox" defaultChecked />
                  <span>Shipping updates</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                  <input type="checkbox" />
                  <span>Promotional emails</span>
                </label>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
