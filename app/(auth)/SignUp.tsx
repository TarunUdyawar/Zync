import {
  Alert,
  Image,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import Colors from "../Data/Colors";
import TextInputField from "../Components/TextInput";
import Button from "../Components/Button";
import * as ImagePicker from "expo-image-picker";
import { useAuth } from "../Context/AuthContext";
import { router } from "expo-router";

export default function SignUp() {
  const [image, setImage] = useState();
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [loading, setLoading] = useState(false);

  const { SignUp: signup } = useAuth();

  const uploadToCloudinary = async (imageUrl: string) => {
    let form = new FormData();
    form.append("file", {
      uri: image,
      name: "profile.jpg",
      type: "image/jpeg",
    } as any);
    form.append("upload_preset", "ZyncApp");
    try {
      const response = await fetch(
        "https://api.cloudinary.com/v1_1/dlykbkq5h/image/upload",
        {
          method: "POST",
          body: form,
        }
      );
      if (response) {
        let data = await response.json();
        console.log(data?.secure_url);
        return data?.secure_url;
      }
    } catch (error: any) {
      let msg = error.message;
      console.log(msg);
    }
  };

  const handleSignUp = async () => {
    if (!name || !email || !password) {
      Alert.alert("Sign Up", "Fill all the Details");
      return;
    }
    try {
      setLoading(true);

      let imageUrl = null;
      if (image) {
        imageUrl = await uploadToCloudinary(image);
        if (!imageUrl) {
          Alert.alert("Signup", "Image upload failed");
          setLoading(false);
          return;
        }
      }

      await signup(name, email, password, imageUrl);
      setLoading(false);
    } catch (error: any) {
      let msg = error.message;
      if (msg.includes("Firebase: Error (auth/email-already-in-use)."))
        msg = "Email already Registered";
      if (
        msg.includes(
          "Firebase: Password should be at least 6 characters (auth/weak-password)."
        )
      )
        msg = "Password should be at least 6 characters";
      if (msg.includes("Firebase: Error (auth/invalid-email)."))
        msg = "Invalid Email";
      console.log(msg);
      Alert.alert("Sign Up", msg);
      setLoading(false);
    }
  };
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 4],
      quality: 0.5,
    });

    console.log(result);

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.backgroundDark,
        alignItems: "center",
        // justifyContent:'center'
      }}
    >
      <ScrollView>
      <SafeAreaView>
        <Text
          style={{
            color: Colors.text,
            fontSize: 22,
            fontWeight: "900",
            marginTop: Platform.OS == 'ios' ? 25 : 75,
            textAlign: "center",
          }}
        >
          Zync up. Speak freely.
        </Text>
        <TouchableOpacity onPress={pickImage}>
          {image ? (
            <Image
              source={{ uri: image }}
              style={{
                height: 100,
                width: 100,
                borderRadius: 99,
                margin: "auto",
                marginTop: 30,
              }}
            />
          ) : (
            <Image
              source={require("../../assets/images/profile.png")}
              style={{
                height: 100,
                width: 100,
                borderRadius: 99,
                margin: "auto",
                marginTop: 30,
              }}
            />
          )}
        </TouchableOpacity>
        <View
          style={{
            marginTop: 50,
            gap: 10,
          }}
        >
          <TextInputField
            label="Enter Your Name"
            onChange={(e) => setName(e)}
          />
          <TextInputField
            label="Enter Your Email"
            onChange={(e) => setEmail(e)}
          />
          <TextInputField
            label="Enter Your Password"
            password
            onChange={(e) => setPassword(e)}
          />
          <Button title="Sign Up" onPress={handleSignUp} loading={loading} />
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
              Already Have An Account ?{" "}
            </Text>
            <Text
            onPress={()=>router.replace('/(auth)/SignIn')}
              style={{
                color: Colors.primary,
                textAlign: "center",
                fontWeight: "900",
                fontSize: 15,
              }}
            >
              Sign In
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({});
