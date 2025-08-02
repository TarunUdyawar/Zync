import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
  FlatList,
  Platform,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";
import Colors from "./Data/Colors";
import { useAuth } from "./Context/AuthContext";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { signOut } from "firebase/auth";
import { auth, firestore } from "./Config/FirebaseConfig";
import { router } from "expo-router";
import { collection, getDocs, orderBy, query } from "firebase/firestore";

export default function Home() {
  const { user, logout } = useAuth();
  const [users, setUsers] = useState([]);
  const [lastMessage, setLastMessage] = useState({});
  const [refreshing, setRefreshing] = useState(false);
  const [loading,setLoading] = useState(false)

  const handleNav = async () => {
    await signOut(auth);
    router.replace("/(auth)/SignIn");
  };

  const handleLogout = async () => {
    Alert.alert("Logout", "Are You Sure You Want to Logout ?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: () => handleNav() },
    ]);
  };

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const userRef = collection(firestore, "users");
      const userSnap = await getDocs(userRef);
      let usersList = [];
      let tempMsg = {};
      for (const doc of userSnap.docs) {
        let data = doc.data();
        if (data?.email !== user?.email) {
          const userId = doc.id;
          usersList.push({
            id: userId,
            name: data.name,
            email: data.email,
            image: data.imageUrl,
          });

          const chatId = [user?.uid, userId].sort().join("_");
          const msgRef = collection(firestore, "chats", chatId, "messages");
          const q = query(msgRef, orderBy("createdAt", "desc"));
          const msgSnap = await getDocs(q);
          if (!msgSnap.empty) {
            const lastMsg = msgSnap.docs[0].data();
            tempMsg[userId] = lastMsg;
          }
        }
      }
      setUsers(usersList);
      setLoading(false)
      setLastMessage(tempMsg);
      console.log(lastMessage);
    } catch (error: any) {
      let msg = error.message;
      console.log(msg);
    }
     setLoading(false)
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    fetchUsers();
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.header}>
        <Text style={styles.title}>Chat Zone</Text>

        <View style={styles.rightSection}>
          <Image source={{ uri: user?.image }} style={styles.profileImage} />
          <TouchableOpacity onPress={handleLogout}>
            <MaterialCommunityIcons name="logout" size={28} color="white" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
      <Text style={styles.subtitle}>Start the convo 🔥</Text>
{loading ? <ActivityIndicator size={'large'}/> :  <FlatList
        data={users}
        refreshing={refreshing}
        onRefresh={onRefresh}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.userCard}
            onPress={() =>
              router.push({
                pathname: "/ChatRoom",
                params: {
                  selectedUserId: item?.id,
                  selectedUserName: item?.name,
                  selectedUserImage: item?.image,
                },
              })
            }
          >
            <Image source={{ uri: item.image }} style={styles.userImage} />
            <View style={{ flex: 1 }}>
              <View style={styles.topRow}>
                <Text style={styles.userName}>{item.name}</Text>
                {lastMessage[item.id]?.createdAt?.toDate && (
                  <Text style={styles.timeText}>
                    {new Date(
                      lastMessage[item.id].createdAt.toDate()
                    ).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </Text>
                )}
              </View>

              {lastMessage[item.id] && (
                <Text style={styles.lastMsg} numberOfLines={1}>
                  {lastMessage[item.id].text || "Media"}
                </Text>
              )}
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingBottom: 100 }}
      /> }
    
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: Platform.OS == "ios" ? 16 : 40,
  },
  title: {
    color: Colors.primary,
    fontSize: 25,
    fontWeight: "800",
  },
  rightSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  profileImage: {
    height: 50,
    width: 50,
    borderRadius: 25,
  },
  subtitle: {
    color: Colors.textMuted,
    fontSize: 20,
    fontWeight: "700",
    marginVertical: 16,
  },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
    backgroundColor: Colors.card,
    padding: 12,
    borderRadius: 10,
  },
  userImage: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    marginRight: 12,
  },
  userName: {
    fontSize: 16,
    color: "white",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  lastMsg: {
    color: "#aaa",
    fontSize: 13,
    marginTop: 2,
    maxWidth: 220,
  },

  timeText: {
    color: "#888",
    fontSize: 11,
    marginLeft: 8,
  },
});
