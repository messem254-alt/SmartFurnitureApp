
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from "react-native";

export default function NotificationsScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const [notifications, setNotifications] = useState([
    {
      id: "1",
      title: "New Furniture Recommendation",
      message: "New furniture suggestions are available for your room.",
      time: "10 minutes ago",
      read: false,
    },
    {
      id: "2",
      title: "Special Furniture Offer",
      message: "Check out the latest offers on selected furniture.",
      time: "1 hour ago",
      read: false,
    },
    {
      id: "3",
      title: "Favorite Item Update",
      message: "Your favorite furniture collection is ready to view.",
      time: "Yesterday",
      read: true,
    },
    {
      id: "4",
      title: "Welcome!",
      message: "Thank you for using Smart Furniture Recommendation.",
      time: "2 days ago",
      read: true,
    },
  ]);

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({ ...item, read: true }))
    );
  };

  const clearNotifications = () => {
    Alert.alert(
      "Clear Notifications",
      "Are you sure you want to clear all notifications?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: () => setNotifications([]),
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Notifications</Text>
        <Text style={styles.subtitle}>
          Stay updated with your furniture activities
        </Text>
      </View>

      <View style={styles.preferenceCard}>
        <View style={styles.preferenceInfo}>
          <Text style={styles.preferenceTitle}>
            Push Notifications
          </Text>
          <Text style={styles.preferenceDescription}>
            Receive updates and important alerts
          </Text>
        </View>

        <Switch
          value={notificationsEnabled}
          onValueChange={setNotificationsEnabled}
          trackColor={{ false: "#CCCCCC", true: "#A5AAEF" }}
          thumbColor={notificationsEnabled ? "#5C67D8" : "#F4F4F4"}
        />
      </View>

      <View style={styles.actionRow}>
        <Text style={styles.sectionTitle}>
          Recent Updates ({unreadCount} unread)
        </Text>

        <TouchableOpacity onPress={markAllAsRead}>
          <Text style={styles.actionText}>Mark all read</Text>
        </TouchableOpacity>
      </View>

      {notifications.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyTitle}>
            No Notifications
          </Text>
          <Text style={styles.emptyText}>
            You are all caught up!
          </Text>
        </View>
      ) : (
        notifications.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.notificationCard,
              !item.read && styles.unreadCard,
            ]}
            onPress={() => markAsRead(item.id)}
          >
            <View style={styles.iconBox}>
              <Text style={styles.icon}>🔔</Text>
            </View>

            <View style={styles.notificationContent}>
              <View style={styles.titleRow}>
                <Text style={styles.notificationTitle}>
                  {item.title}
                </Text>

                {!item.read && (
                  <View style={styles.unreadDot} />
                )}
              </View>

              <Text style={styles.message}>
                {item.message}
              </Text>

              <Text style={styles.time}>{item.time}</Text>
            </View>
          </TouchableOpacity>
        ))
      )}

      <TouchableOpacity
        style={styles.clearButton}
        onPress={clearNotifications}
      >
        <Text style={styles.clearButtonText}>
          Clear All Notifications
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FC",
    padding: 18,
  },
  header: {
    marginTop: 20,
    marginBottom: 22,
  },
  heading: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#292A48",
  },
  subtitle: {
    fontSize: 13,
    color: "#777777",
    marginTop: 6,
  },
  preferenceCard: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  preferenceInfo: {
    flex: 1,
    paddingRight: 10,
  },
  preferenceTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#292A48",
  },
  preferenceDescription: {
    fontSize: 12,
    color: "#888888",
    marginTop: 5,
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#292A48",
  },
  actionText: {
    color: "#5C67D8",
    fontWeight: "600",
    fontSize: 12,
  },
  notificationCard: {
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 13,
    flexDirection: "row",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#EEEEF4",
  },
  unreadCard: {
    borderColor: "#C9CCF5",
    backgroundColor: "#F0F1FF",
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#E9EAFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  icon: {
    fontSize: 20,
  },
  notificationContent: {
    flex: 1,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  notificationTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#292A48",
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#5C67D8",
    marginLeft: 5,
  },
  message: {
    fontSize: 12,
    color: "#666666",
    marginTop: 6,
    lineHeight: 18,
  },
  time: {
    fontSize: 11,
    color: "#999999",
    marginTop: 8,
  },
  emptyBox: {
    backgroundColor: "#FFFFFF",
    padding: 30,
    borderRadius: 14,
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#292A48",
  },
  emptyText: {
    fontSize: 13,
    color: "#888888",
    marginTop: 7,
  },
  clearButton: {
    backgroundColor: "#5C67D8",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
    marginBottom: 30,
  },
  clearButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
});
