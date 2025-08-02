import {
  Dimensions,
  FlatList,
  Image,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { useAuth } from "./Context/AuthContext";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { firestore } from "./Config/FirebaseConfig";
import KeyboardAvoidingWrapper from "./KeyboardAvoidingView";
import Ionicons from "@expo/vector-icons/Ionicons";

const width = Dimensions.get("screen").width;

export default function ChatRoom() {



  const { selectedUserId, selectedUserName, selectedUserImage } =
    useLocalSearchParams();
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const chatId = [user?.uid, selectedUserId].sort().join("_");

  useEffect(() => {
    const msgRef = collection(firestore, "chats", chatId, "messages");
    const q = query(msgRef, orderBy("createdAt", "asc"));

    const unsub = onSnapshot(q, (snapshot) => {
      const allMsgs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(allMsgs);
    });

    return () => unsub();
  }, []);


 
  const sendMessage = async () => {
    if (!input.trim()) return;
    const msgRef = collection(firestore, "chats", chatId, "messages");
    await addDoc(msgRef, {
      text: input,
      senderId: user?.uid,
      receiverId: selectedUserId,
      createdAt: serverTimestamp(),
    });
    setInput("");
   

  };

  return (
    <KeyboardAvoidingWrapper>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#000" }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Image source={{ uri: selectedUserImage }} style={styles.avatar} />
          <Text style={styles.name}>{selectedUserName}</Text>
        </View>

        <FlatList
          data={messages}
         
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View
              style={[
                styles.msgBubble,
                item.senderId === user?.uid ? styles.myMsg : styles.theirMsg,
              ]}
            >
              <Text style={styles.msgText}>{item.text}</Text>
            </View>
          )}
          contentContainerStyle={{ paddingBottom: 80 }}
        />

        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Type a message..."
            value={input}
            onChangeText={setInput}
            style={styles.input}
          />
          <TouchableOpacity onPress={sendMessage} style={styles.sendBtn}>
            <Text style={{ color: "white" }}>Send</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: "#333",
    gap: 10,
    margin: Platform.OS =='android' ? 25 : 0
  },

  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  name: { color: "white", fontSize: 18, fontWeight: "600" },
  msgBubble: {
    marginVertical: 6,
    maxWidth: "70%",
    padding: 10,
    borderRadius: 10,
  },
  myMsg: {
    backgroundColor: "#007aff",
    alignSelf: "flex-end",
    marginRight: 12,
    borderBottomRightRadius: 0,
  },
  theirMsg: {
    backgroundColor: "#333",
    alignSelf: "flex-start",
    marginLeft: 12,
    borderBottomLeftRadius: 0,
  },
  msgText: { color: "white" },
  inputContainer: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    // borderColor: "#444",
    width: width - 60,
    marginBottom: 20,
    margin: "auto",
  },
  input: {
    flex: 1,
    backgroundColor: "#222",
    color: "white",
    padding: 10,
    borderRadius: 20,
    marginRight: 10,
  },
  sendBtn: {
    backgroundColor: "#007aff",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
});
