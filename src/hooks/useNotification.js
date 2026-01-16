import { useState, useCallback } from 'react';

export const useNotification = () => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((message, type = 'info') => {
    const id = Date.now();
    
    setNotifications(prev => [
      ...prev,
      { id, message, type }
    ]);

    // Auto-dismiss after 5 seconds
    setTimeout(() => {
      // eslint-disable-next-line react-hooks/immutability
      removeNotification(id);
    }, 5000);
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  }, []);

  const success = useCallback((message) => {
    addNotification(message, 'success');
  }, [addNotification]);

  const error = useCallback((message) => {
    addNotification(message, 'error');
  }, [addNotification]);

  const warning = useCallback((message) => {
    addNotification(message, 'warning');
  }, [addNotification]);

  const info = useCallback((message) => {
    addNotification(message, 'info');
  }, [addNotification]);

  return {
    notifications,
    success,
    error,
    warning,
    info,
    removeNotification
  };
};