
import React, { useState } from "react";
import {
  View,
  Text,
  Switch,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";

export default function SettingsScreen({ navigation }) {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [recommendations, setRecommendations] = useState(true);

  const settings = [
    {
      title: "Push Notifications",
      description: "Receive application notifications",
      value: notifications,
      onChange: setNotifications,
    },
    {
      title: "Dark Mode",
      description: "Enable dark appearance",
      value: darkMode,
      onChange: setDarkMode,
    },
    {
      title: "Furniture Recommendations",
      description: "Receive furniture suggestions",
      value: recommendations,
      onChange: setRecommendations,
    },
  ];

  return (
    <ScrollView
      style={[
        styles.container,
        darkMode && styles.darkContainer,
      ]}
    >
      <Text style={[styles.heading, darkMode && styles.darkText]}>
        Settings
      </Text>

      <Text style={[styles.subtitle, darkMode && styles.darkText]}>
        Manage your application preferences
      </Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>

        {settings.map((item, index) => (
          <View style={styles.settingRow} key={index}>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingTitle, darkMode && styles.darkText]}>
                {item.title}
              </Text>
              <Text style={styles.description}>
                {item.description}
              </Text>
            </View>

            <Switch
              value={item.value}
              onValueChange={item.onChange}
            />
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert("Profile", "Profile settings")}
        >
          <Text style={[styles.menuText, darkMode && styles.darkText]}>
            Edit Profile
          </Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert("Privacy", "Privacy settings")}
        >
          <Text style={[styles.menuText, darkMode && styles.darkText]}>
            Privacy Policy
          </Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert("Help", "Contact support")}
        >
          <Text style={[styles.menuText, darkMode && styles.darkText]}>
            Help & Support
          </Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() =>
          Alert.alert("Logout", "Connect this button to your logout function.")
        }
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FC",
    padding: 20,
  },
  darkContainer: {
    backgroundColor: "#202235",
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#25264A",
    marginTop: 20,
  },
  subtitle: {
    fontSize: 14,
    color: "#777",
    marginTop: 6,
    marginBottom: 25,
  },
  darkText: {
    color: "#FFFFFF",
  },
  section: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#5C67D8",
    marginBottom: 15,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEF2",
  },
  settingInfo: {
    flex: 1,
    paddingRight: 10,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#292A40",
  },
  description: {
    fontSize: 12,
    color: "#888",
    marginTop: 4,
  },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEF2",
  },
  menuText: {
    fontSize: 15,
    color: "#292A40",
  },
  arrow: {
    fontSize: 24,
    color: "#5C67D8",
  },
  logoutButton: {
    backgroundColor: "#5C67D8",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 30,
  },
  logoutText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
