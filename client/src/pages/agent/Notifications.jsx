import React, { useState } from 'react';
import '../../styles/notificationsAgent.css';

const DEMO_NOTIFICATIONS = [
  {
    id: 1,
    type: 'complaint',
    title: 'User Complaint Received',
    message: 'You just received a complaint from a user about medication availability',
    time: '2 hours ago',
    isRead: false,
    action: 'View'
  },
  {
    id: 2,
    type: 'chemist',
    title: 'Chemist Inactive',
    message: 'A chemist has been inactive for a week. Please follow up with them',
    time: '1 day ago',
    isRead: false,
    action: 'View'
  },
  {
    id: 3,
    type: 'registration',
    title: 'Patient Registration Approved',
    message: 'Your offline patient registration has been verified and approved',
    time: '3 days ago',
    isRead: true,
    action: 'View'
  },
  {
    id: 4,
    type: 'reward',
    title: 'Reward Points Credited',
    message: 'You earned 250 reward points for completing patient verification tasks',
    time: '4 days ago',
    isRead: true,
    action: 'View'
  },
  {
    id: 5,
    type: 'task',
    title: 'Weekly Task Reminder',
    message: 'You have 2 remaining tasks to complete this week for maximum rewards',
    time: '5 days ago',
    isRead: true,
    action: 'View'
  },
  {
    id: 6,
    type: 'alert',
    title: 'Malaria Outbreak Alert',
    message: 'A potential malaria outbreak has been reported in your region. Take precautions.',
    time: '1 week ago',
    isRead: true,
    action: 'View'
  },
  {
    id: 7,
    type: 'verification',
    title: 'Patient Dose Verification Needed',
    message: 'Patient Adekunle needs dose verification. Please check and confirm.',
    time: '1 week ago',
    isRead: true,
    action: 'View'
  },
  {
    id: 8,
    type: 'chemist',
    title: 'Stock Update Required',
    message: 'Chemist at Ilupeju pharmacy needs urgent stock count update',
    time: '2 weeks ago',
    isRead: true,
    action: 'View'
  }
];

const Icons = {
  AlertCircle: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  ),
  CheckCircle: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
  ),
  Users: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  Store: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 3L5 7v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7l-4-4z"/>
      <line x1="6" y1="7" x2="18" y2="7"/>
      <path d="M9 11v4M15 11v4"/>
    </svg>
  ),
  Trophy: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 9H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-2m-4-3V5a2 2 0 1 0-4 0v1m4 0a2 2 0 1 0 4 0"/>
    </svg>
  ),
  Target: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="1"/>
      <circle cx="12" cy="12" r="5"/>
      <circle cx="12" cy="12" r="9"/>
    </svg>
  ),
  Close: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  )
};

export default function AgentNotifications() {
  const [notifications, setNotifications] = useState(DEMO_NOTIFICATIONS);
  const [filter, setFilter] = useState('all');

  const getIconForType = (type) => {
    switch(type) {
      case 'complaint':
        return <Icons.AlertCircle />;
      case 'chemist':
        return <Icons.Store />;
      case 'registration':
      case 'verification':
        return <Icons.CheckCircle />;
      case 'reward':
        return <Icons.Trophy />;
      case 'task':
      case 'alert':
        return <Icons.Target />;
      default:
        return <Icons.AlertCircle />;
    }
  };

  const getColorForType = (type) => {
    switch(type) {
      case 'complaint':
        return 'complaint';
      case 'chemist':
        return 'chemist';
      case 'registration':
      case 'verification':
        return 'success';
      case 'reward':
        return 'reward';
      case 'task':
      case 'alert':
        return 'alert';
      default:
        return 'default';
    }
  };

  const filteredNotifications = filter === 'all' 
    ? notifications 
    : filter === 'unread' 
    ? notifications.filter(n => !n.isRead)
    : notifications.filter(n => n.isRead);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleMarkAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, isRead: true } : n
    ));
  };

  const handleDismiss = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  return (
    <div className="agent-notifications-container">
      {/* Header */}
      <header className="agent-notif-header">
        <div className="agent-notif-title">
          <h1>Notifications</h1>
          {unreadCount > 0 && (
            <span className="agent-notif-badge">{unreadCount}</span>
          )}
        </div>
        {unreadCount > 0 && (
          <button className="agent-mark-all-btn" onClick={handleMarkAllAsRead}>
            Mark all as read
          </button>
        )}
      </header>

      {/* Filters */}
      <div className="agent-notif-filters">
        <button 
          className={`agent-filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({notifications.length})
        </button>
        <button 
          className={`agent-filter-btn ${filter === 'unread' ? 'active' : ''}`}
          onClick={() => setFilter('unread')}
        >
          Unread ({unreadCount})
        </button>
        <button 
          className={`agent-filter-btn ${filter === 'read' ? 'active' : ''}`}
          onClick={() => setFilter('read')}
        >
          Read ({notifications.filter(n => n.isRead).length})
        </button>
      </div>

      {/* Notifications List */}
      <div className="agent-notif-list">
        {filteredNotifications.length === 0 ? (
          <div className="agent-notif-empty">
            <p>No notifications</p>
            <span>You're all caught up!</span>
          </div>
        ) : (
          filteredNotifications.map(notification => (
            <div 
              key={notification.id} 
              className={`agent-notif-item ${getColorForType(notification.type)} ${!notification.isRead ? 'unread' : ''}`}
            >
              <div className="agent-notif-icon">
                {getIconForType(notification.type)}
              </div>
              <div className="agent-notif-content">
                <h3 className="agent-notif-item-title">{notification.title}</h3>
                <p className="agent-notif-item-message">{notification.message}</p>
                <span className="agent-notif-item-time">{notification.time}</span>
              </div>
              <div className="agent-notif-actions">
                <button className="agent-notif-action-btn view">
                  {notification.action}
                </button>
                {!notification.isRead && (
                  <button 
                    className="agent-notif-action-btn read"
                    onClick={() => handleMarkAsRead(notification.id)}
                    title="Mark as read"
                  >
                    ●
                  </button>
                )}
                <button 
                  className="agent-notif-action-btn dismiss"
                  onClick={() => handleDismiss(notification.id)}
                  title="Dismiss"
                >
                  <Icons.Close />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
