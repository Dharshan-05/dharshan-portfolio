import React, { useState, useEffect } from 'react';
import { ObsidianSecurityGate } from './ObsidianSecurityGate';
import { AdminStudio } from './AdminStudio';

interface AdminPortalProps {
  onClose: () => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({ onClose }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('dharshan_sys_admin_authenticated') === 'true';
  });

  useEffect(() => {
    // Scroll to top when admin portal opens
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleAuthenticated = () => {
    setIsAuthenticated(true);
  };

  const handleExit = () => {
    window.location.hash = '';
    onClose();
  };

  if (!isAuthenticated) {
    return (
      <ObsidianSecurityGate
        onAuthenticated={handleAuthenticated}
        onCancel={handleExit}
      />
    );
  }

  return <AdminStudio onExit={handleExit} />;
};
