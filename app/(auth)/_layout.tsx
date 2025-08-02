import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { AuthProvider } from '../Context/AuthContext'
import { Stack } from 'expo-router'

export default function RootLayout() {
  return (
   <AuthProvider>
    <Stack
    screenOptions={{
      headerShown:false
    }}
    />
   </AuthProvider>
  )
}

const styles = StyleSheet.create({})