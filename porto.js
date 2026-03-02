import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const webProjects = [
  {
    id: 'w1',
    title: 'Web Toko Alat Olahraga',
    desc: 'Sistem informasi penjualan berbasis web untuk tugas akhir semester.',
    tech: 'React, Node.js, MySQL',
  },
  {
    id: 'w2',
    title: 'Data Mining Heart Disease',
    desc: 'Analisis klasifikasi penyakit jantung menggunakan Naive Bayes.',
    tech: 'Python, Flask, Scikit-learn',
  },
];

const videoProjects = [
  {
    id: 'v1',
    title: 'Cinematic Hunting UFO',
    desc: 'Dokumentasi hunting foto bareng UKM UFO UPN.',
    tech: 'Sony a7III, Adobe Premiere Pro',
  },
  {
    id: 'v2',
    title: 'Short Movie: Project Arza',
    desc: 'Eksperimen visual dengan teknik color grading profesional.',
    tech: 'Sony a6000, DaVinci Resolve',
  },
];

const ProjectCard = ({ title, desc, tech }) => (
  <TouchableOpacity style={styles.card} activeOpacity={0.7}>
    <Text style={styles.projectTitle}>{title}</Text>
    <Text style={styles.projectDesc}>{desc}</Text>
    <View style={styles.techStack}>
      <Text style={styles.techText}>Tools: {tech}</Text>
    </View>
  </TouchableOpacity>
);

const Porto = () => (
  <View style={styles.container}>
    {/* Kategori Web Development */}
    <View style={styles.sectionHeader}>
      <View style={styles.iconCircle}>
        <Text style={styles.iconEmoji}>💻</Text>
      </View>
      <Text style={styles.sectionTitle}>Web Development</Text>
    </View>
    {webProjects.map((item) => (
      <ProjectCard key={item.id} {...item} />
    ))}

    {/* Kategori Videografi */}
    <View style={[styles.sectionHeader, { marginTop: 25 }]}>
      <View style={[styles.iconCircle, { backgroundColor: '#E1F5FE' }]}>
        <Text style={styles.iconEmoji}>🎥</Text>
      </View>
      <Text style={styles.sectionTitle}>Videografi</Text>
    </View>
    {videoProjects.map((item) => (
      <ProjectCard key={item.id} {...item} />
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 10,
    paddingBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  iconCircle: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  iconEmoji: {
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    elevation: 1, // Shadow tipis buat Android
    shadowColor: '#000', // Shadow buat iOS
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
  },
  projectTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  projectDesc: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
    lineHeight: 18,
  },
  techStack: {
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#FAFAFA',
  },
  techText: {
    fontSize: 11,
    color: '#84B179',
    fontWeight: '600',
  },
});

export default Porto;