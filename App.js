import React from 'react';
import { StyleSheet, Text, View, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Profile from './profile'; 
import Porto from './porto';

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      
      {/* Header Tetap di Atas */}
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>Portfolio</Text>
      </View>

      <ScrollView 
        style={styles.container} 
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Section - Nama Panji dihapus */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>Halo, Selamat Datang!</Text>
        </View>

        {/* Komponen Profile & Porto Lu */}
        <Profile />
        <Porto />

        {/* Footer Minimalis */}
        <View style={styles.footer}>
          <View style={styles.divider} />
          <Text style={styles.footerName}>Arza</Text>
          <Text style={styles.footerCredit}>Built with React Native & Expo</Text>
          
          <View style={styles.socialRow}>
            <TouchableOpacity><Text style={styles.socialLink}>Instagram</Text></TouchableOpacity>
            <Text style={styles.separator}>•</Text>
            <TouchableOpacity><Text style={styles.socialLink}>GitHub</Text></TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#84B179', // Konsisten dengan warna brand hijau lu
  },
  headerContainer: {
    backgroundColor: '#84B179',
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  contentContainer: {
    paddingBottom: 20,
  },
  welcomeSection: {
    padding: 25,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginBottom: 15,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  subText: {
    fontSize: 13,
    color: '#888',
    marginTop: 4,
  },
  footer: {
    marginTop: 40,
    paddingBottom: 40,
    alignItems: 'center',
  },
  divider: {
    width: '40%',
    height: 1,
    backgroundColor: '#EEE',
    marginBottom: 20,
  },
  footerName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#444',
  },
  footerCredit: {
    fontSize: 11,
    color: '#BBB',
    marginTop: 2,
    marginBottom: 15,
  },
  socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  socialLink: {
    color: '#84B179',
    fontSize: 13,
    fontWeight: '600',
    marginHorizontal: 10,
  },
  separator: {
    color: '#DDD',
  },
});