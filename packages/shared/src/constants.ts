export const API_BASE_PATH = "/api/v1";

export const SOCKET_EVENTS = {
  connection: "user_connected",
  disconnection: "user_disconnected",
  message: {
    send: "send_message",
    receive: "new_message",
    read: "message_read",
    typing: "typing_indicator"
  },
  notification: {
    new: "new_notification",
    read: "notification_read"
  },
  safety: {
    checkIn: "safety_checkin",
    alert: "safety_alert"
  },
  presence: {
    online: "user_online",
    offline: "user_offline"
  }
} as const;

export const SUBSCRIPTION_TIERS = ["Free", "Plus", "Premium"] as const;