import { createContext, useContext, useState, useEffect } from 'react';

const UserProfileContext = createContext();

export function UserProfileProvider({ children }) {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('userProfile');
    return saved ? JSON.parse(saved) : {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      addresses: [],
      defaultAddress: null
    };
  });

  useEffect(() => {
    localStorage.setItem('userProfile', JSON.stringify(profile));
  }, [profile]);

  const updateProfile = (data) => {
    setProfile(prev => ({ ...prev, ...data }));
  };

  const addAddress = (address) => {
    setProfile(prev => {
      const newAddresses = [...prev.addresses, { ...address, id: Date.now() }];
      return {
        ...prev,
        addresses: newAddresses,
        defaultAddress: prev.defaultAddress || newAddresses[0].id
      };
    });
  };

  const updateAddress = (id, address) => {
    setProfile(prev => ({
      ...prev,
      addresses: prev.addresses.map(a => a.id === id ? { ...a, ...address } : a)
    }));
  };

  const deleteAddress = (id) => {
    setProfile(prev => ({
      ...prev,
      addresses: prev.addresses.filter(a => a.id !== id),
      defaultAddress: prev.defaultAddress === id ? null : prev.defaultAddress
    }));
  };

  const setDefaultAddress = (id) => {
    setProfile(prev => ({ ...prev, defaultAddress: id }));
  };

  const isProfileComplete = () => {
    return profile.firstName && profile.lastName && profile.email && profile.phone;
  };

  return (
    <UserProfileContext.Provider value={{
      profile, updateProfile, addAddress, updateAddress, deleteAddress, setDefaultAddress, isProfileComplete
    }}>
      {children}
    </UserProfileContext.Provider>
  );
}

export const useUserProfile = () => useContext(UserProfileContext);
