import {
  Alert,
  Image,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState } from "react";
import Colors from "../Data/Colors";
import TextInputField from "../Components/TextInput";
import Button from "../Components/Button";
import { router } from "expo-router";
import { useAuth } from "../Context/AuthContext";

export default function SignIn() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [loading, setLoading] = useState(false);

  const { SignIn: signin } = useAuth();

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Sign In", "Fill all the Details");
      return;
    }
    try {
      setLoading(true)
      await signin(email, password);
      setLoading(false)
    } catch (error:any) {
      let msg = error.message
       if (msg.includes("Firebase: Error (auth/invalid-email)."))
        msg = "Invalid Email";
       if (msg.includes("Firebase: Error (auth/invalid-credential)."))
        msg = "Invalid Credentials";

      console.log(msg)
         Alert.alert("Sign Up", msg);
         setLoading(false)
    }
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.backgroundDark,
        alignItems: "center",
      }}
    >
      <ScrollView>
        <SafeAreaView>
          <Image
            source={require("../../assets/images/Signin.png")}
            style={{
              width: 250,
              height: 250,
              margin: "auto",
              marginTop: Platform.OS == "ios" ? 25 : 75,
            }}
          />
          <Text
            style={{
              color: Colors.text,
              fontSize: 22,
              fontWeight: "900",
              marginTop:  25,
              textAlign: "center",
            }}
          >
            Time to Zync.
          </Text>
          <View
            style={{
              marginTop: 50,
              gap: 10,
            }}
          >
            <TextInputField
              label="Enter Your Email"
              onChange={(e) => setEmail(e)}
            />
            <TextInputField
              label="Enter Your Password"
              password
              onChange={(e) => setPassword(e)}
            />
            <Button title="Sign In" onPress={handleSignIn} loading={loading} />
            <Pressable
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 30,
              }}
            >
              <Text
                style={{
                  color: Colors.textLight,
                  textAlign: "center",
                  fontWeight: "600",
                  fontSize: 15,
                }}
              >
                Don&apos;t Have An Account ?{" "}
              </Text>
              <Text
                onPress={() => router.replace("/(auth)/SignUp")}
                style={{
                  color: Colors.primary,
                  textAlign: "center",
                  fontWeight: "900",
                  fontSize: 15,
                }}
              >
                Sign Up
              </Text>
            </Pressable>
          </View>
        </SafeAreaView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({});
