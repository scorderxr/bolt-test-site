import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../theme/ThemeContext';
import './StatusBar.css';

const StatusBar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [time, setTime] = useState(new Date());
  const [connectionStatus, setConnectionStatus] = useState<'online' | 'degraded' | 'offline'>('online');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  const notifications = [
    { id: 1, type: 'alert', message: 'Mission THUNDERSTRIKE status updated', time: '2m ago', unread: true },
    { id: 2, type: 'info', message: 'New flight plan submitted for review', time: '15m ago', unread: true },
    { id: 3, type: 'success', message: 'Aircraft F-22 maintenance complete', time: '1h ago', unread: false },
    { id: 4, type: 'warning', message: 'Weather advisory for Sector 7', time: '2h ago', unread: false },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Simulate random connection status changes
  useEffect(() => {
    const statusInterval = setInterval(() => {
      const rand = Math.random();
      if (rand > 0.95) {
        setConnectionStatus('degraded');
        setTimeout(() => setConnectionStatus('online'), 3000);
      }
    }, 10000);

    return () => clearInterval(statusInterval);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const getConnectionIcon = () => {
    switch (connectionStatus) {
      case 'online':
        return '◉';
      case 'degraded':
        return '◐';
      case 'offline':
        return '○';
    }
  };

  const handleLogout = () => {
    setShowUserMenu(false);
    navigate('/login');
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'alert':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        );
      case 'success':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        );
      case 'warning':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="16" x2="12" y2="12"/>
            <line x1="12" y1="8" x2="12.01" y2="8"/>
          </svg>
        );
    }
  };

  return (
    <div className="status-bar">
      <div className="status-bar__left">
        <div className="status-bar__logo">
          <span className="status-bar__logo-icon">◆</span>
          <span className="status-bar__logo-text">AVIATION OPS</span>
        </div>
        <div className="status-bar__divider"></div>
        <div className="status-bar__connection">
          <span className={`status-bar__connection-icon status-bar__connection-icon--${connectionStatus}`}>
            {getConnectionIcon()}
          </span>
          <span className="status-bar__connection-text">
            {connectionStatus === 'online' && 'LINK ACTIVE'}
            {connectionStatus === 'degraded' && 'LINK DEGRADED'}
            {connectionStatus === 'offline' && 'LINK LOST'}
          </span>
        </div>
      </div>
      
      <div className="status-bar__center">
        <div className="status-bar__time">
          <span className="status-bar__time-value">{formatTime(time)}</span>
          <span className="status-bar__time-label">ZULU</span>
        </div>
        <div className="status-bar__date">{formatDate(time)}</div>
      </div>
      
      <div className="status-bar__right">
        <div className="status-bar__indicators">
          <div className="status-bar__indicator status-bar__indicator--active" title="Radar Active">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <circle cx="12" cy="12" r="4"/>
              <line x1="12" y1="2" x2="12" y2="6"/>
              <line x1="12" y1="18" x2="12" y2="22"/>
              <line x1="2" y1="12" x2="6" y2="12"/>
              <line x1="18" y1="12" x2="22" y2="12"/>
            </svg>
          </div>
          <div className="status-bar__indicator status-bar__indicator--active" title="Comms Online">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M8.5 19H5a2 2 0 01-2-2V7a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-3.5"/>
              <path d="M12 12v7"/>
              <path d="M8 16l4 4 4-4"/>
            </svg>
          </div>
          <div className="status-bar__indicator" title="Weapons Safe">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
        </div>
        
        <div className="status-bar__divider"></div>
        
        <button 
          className="status-bar__theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5"/>
              <line x1="12" y1="1" x2="12" y2="3"/>
              <line x1="12" y1="21" x2="12" y2="23"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
              <line x1="1" y1="12" x2="3" y2="12"/>
              <line x1="21" y1="12" x2="23" y2="12"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
            </svg>
          )}
        </button>

        {/* Notifications */}
        <div className="status-bar__notifications" ref={notificationRef}>
          <button 
            className={`status-bar__notification-btn ${showNotifications ? 'status-bar__notification-btn--active' : ''}`}
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowUserMenu(false);
            }}
            aria-label="Notifications"
            title="Notifications"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            {unreadCount > 0 && (
              <span className="status-bar__notification-badge">{unreadCount}</span>
            )}
          </button>

          {showNotifications && (
            <div className="status-bar__dropdown status-bar__dropdown--notifications">
              <div className="status-bar__dropdown-header">
                <span>NOTIFICATIONS</span>
                <span className="status-bar__dropdown-count">{unreadCount} NEW</span>
              </div>
              <div className="status-bar__dropdown-list">
                {notifications.map(notification => (
                  <div 
                    key={notification.id} 
                    className={`status-bar__notification-item ${notification.unread ? 'status-bar__notification-item--unread' : ''}`}
                  >
                    <div className={`status-bar__notification-icon status-bar__notification-icon--${notification.type}`}>
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="status-bar__notification-content">
                      <p className="status-bar__notification-message">{notification.message}</p>
                      <span className="status-bar__notification-time">{notification.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="status-bar__dropdown-footer">
                <button className="status-bar__dropdown-action">View All Notifications</button>
              </div>
            </div>
          )}
        </div>

        {/* User Menu */}
        <div className="status-bar__user" ref={userMenuRef}>
          <button 
            className={`status-bar__avatar ${showUserMenu ? 'status-bar__avatar--active' : ''}`}
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowNotifications(false);
            }}
            aria-label="User menu"
            title="User menu"
          >
            <span className="status-bar__avatar-initials">AD</span>
            <span className="status-bar__avatar-status"></span>
          </button>

          {showUserMenu && (
            <div className="status-bar__dropdown status-bar__dropdown--user">
              <div className="status-bar__dropdown-header">
                <div className="status-bar__user-info">
                  <span className="status-bar__user-name">Admin</span>
                  <span className="status-bar__user-role">System Administrator</span>
                </div>
              </div>
              <div className="status-bar__dropdown-list">
                <button className="status-bar__menu-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                  <span>Profile</span>
                </button>
                <button className="status-bar__menu-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3"/>
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                  </svg>
                  <span>Settings</span>
                </button>
                <button className="status-bar__menu-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                    <line x1="12" y1="17" x2="12.01" y2="17"/>
                  </svg>
                  <span>Help</span>
                </button>
                <div className="status-bar__menu-divider"></div>
                <button className="status-bar__menu-item status-bar__menu-item--danger" onClick={handleLogout}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                    <polyline points="16 17 21 12 16 7"/>
                    <line x1="21" y1="12" x2="9" y2="12"/>
                  </svg>
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatusBar;
