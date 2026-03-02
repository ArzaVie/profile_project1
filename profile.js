import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const userData = {
  name: 'Arza',
  username: '@arza.upn',
  bio: 'React Native Developer | Sony a7III Enthusiast\nStudent at UPN',
  stats: {
    posts: 24,
    followers: '850',
    following: 412,
  },
};

const StatItem = ({ value, label }) => (
  <View style={styles.statItem}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const Profile = () => (
  <View style={styles.container}>
    {/* Cover Placeholder (Warna Solid) */}
    <View style={styles.coverPlaceholder} />

    {/* Avatar Placeholder (Inisial Nama) */}
    <View style={styles.avatarContainer}>
      <View style={styles.avatarPlaceholder}>
        <Text style={styles.avatarInitial}>A</Text>
      </View>
    </View>

    {/* Info Section */}
    <View style={styles.infoSection}>
      <Text style={styles.name}>{userData.name}</Text>
      <Text style={styles.username}>{userData.username}</Text>
      <Text style={styles.bio}>{userData.bio}</Text>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <StatItem value={userData.stats.posts} label="Project" />
        <View style={styles.statDivider} />
        <StatItem value={userData.stats.followers} label="Followers" />
        <View style={styles.statDivider} />
        <StatItem value={userData.stats.following} label="Following" />
      </View>

      {/* Action Buttons */}
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.btnPrimary} activeOpacity={0.8}>
          <Text style={styles.btnPrimaryText}>Edit Profil</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnSecondary} activeOpacity={0.8}>
          <Text style={styles.btnSecondaryText}>Kontak</Text>
        </TouchableOpacity>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: { 
    backgroundColor: '#fff', 
    borderRadius: 20, 
    overflow: 'hidden', 
    marginHorizontal: 15, 
    elevation: 2, 
    shadowColor: '#000', 
    shadowOpacity: 0.1, 
    shadowRadius: 10 
  },
  coverPlaceholder: { 
    width: '100%', 
    height: 120, 
    backgroundColor: '#E0E0E0' // Warna abu-abu netral
  },
  avatarContainer: {
    alignItems: 'center',
    marginTop: -45,
  },
  avatarPlaceholder: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#84B179', // Hijau brand lu
    borderWidth: 4,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitial: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  infoSection: {
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginTop: 10,
  },
  username: { fontSize: 14, color: '#888', marginTop: 2 },
  bio: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  statsRow: { flexDirection: 'row', marginTop: 20, alignItems: 'center' },
  statItem: { alignItems: 'center', flex: 1 },
  statValue: { fontSize: 18, fontWeight: '700', color: '#1a1a1a' },
  statLabel: { fontSize: 12, color: '#888', marginTop: 2 },
  statDivider: { width: 1, height: 30, backgroundColor: '#e0e0e0' },
  actionRow: { flexDirection: 'row', gap: 10, marginTop: 20 },
  btnPrimary: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#84B179',
    alignItems: 'center',
  },
  btnPrimaryText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  btnSecondary: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#84B179',
    alignItems: 'center',
  },
  btnSecondaryText: { color: '#84B179', fontWeight: '700', fontSize: 14 },
});

export default Profile;