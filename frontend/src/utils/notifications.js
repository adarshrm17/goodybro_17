export const getNotifications = (userId) => {
  if (!userId) return [];
  const key = `notifications_user_${userId}`;
  const data = localStorage.getItem(key);
  if (!data) {
    const defaultNotifs = [
      { id: 'n1', text: 'System generated 5 new suggested connections for you.', time: '2 hours ago', type: 'system', unread: true },
      { id: 'n2', text: 'Sarah Jenkins accepted your friend request.', time: '5 hours ago', type: 'accept', unread: true }
    ];
    localStorage.setItem(key, JSON.stringify(defaultNotifs));
    return defaultNotifs;
  }
  return JSON.parse(data);
};

export const addNotification = (userId, text) => {
  if (!userId) return;
  const key = `notifications_user_${userId}`;
  const existing = getNotifications(userId);
  const newNotif = {
    id: 'n_' + Date.now(),
    text,
    time: 'Just now',
    type: 'request',
    unread: true
  };
  const updated = [newNotif, ...existing];
  localStorage.setItem(key, JSON.stringify(updated));
  window.dispatchEvent(new Event('notifications-updated'));
};

export const markAllNotificationsRead = (userId) => {
  if (!userId) return;
  const key = `notifications_user_${userId}`;
  const existing = getNotifications(userId);
  const updated = existing.map(n => ({ ...n, unread: false }));
  localStorage.setItem(key, JSON.stringify(updated));
  window.dispatchEvent(new Event('notifications-updated'));
};
