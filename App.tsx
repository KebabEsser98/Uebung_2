
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, SafeAreaView, ScrollView, useWindowDimensions } from 'react-native';
import Card from './Card';
import ContactChip from './ContactChip';


const AVATAR = require('./assets/Herr Bojar.png');
const CONTACTS = [
  { type: 'phone', value: '+43 67762342440' },
  { type: 'email', value: 'makidudel@gmail.com' },
];

export default function App() {
  const { width } = useWindowDimensions();
  const isWide = width > 500;
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card style={[styles.card, isWide ? styles.cardWide : styles.cardNarrow]}>  
          <View style={[styles.header, isWide ? styles.row : styles.column]}>  
            <Image source={AVATAR} style={styles.avatar} resizeMode="cover" />
            <View style={styles.infoFields}>
              <View style={styles.infoRow}><Text style={styles.label}>Vorname: Markus</Text></View>
              <View style={styles.infoRow}><Text style={styles.label}>Nachname: Pojar</Text></View>
              <View style={styles.infoRow}><Text style={styles.label}>Adresse: Am Holzplatz 15</Text></View>
              <View style={styles.infoRow}><Text style={styles.label}>Schuhgröße: 48</Text></View>
              <View style={styles.infoRow}><Text style={styles.label}>Augenfarbe: Aquamarin</Text></View>
            </View>
          </View>
          <View style={styles.chipRowCentered}>
            {CONTACTS.map((c) => (
              <ContactChip key={c.type} type={c.type as any} value={c.value} disabled />
            ))}
          </View>
        </Card>
        <StatusBar style="auto" />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f6f8fa',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    marginVertical: 24,
  },
  cardWide: {
    alignSelf: 'center',
  },
  cardNarrow: {
    alignSelf: 'stretch',
  },
  header: {
    alignItems: 'center',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  column: {
    flexDirection: 'column',
    gap: 0,
  },
  avatar: {
    width: 90,
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#e0e0e0',
  },
  infoFields: {
    flex: 1,
    justifyContent: 'center',
    marginLeft: 16,
    gap: 6,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  label: {
    fontWeight: 'bold',
    fontSize: 15,
    color: '#222',
    minWidth: 90,
  },
  value: {
    fontSize: 15,
    color: '#444',
    flex: 1,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    gap: 8,
    marginTop: 8,
  },
  chipRowCentered: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    marginTop: 12,
  },
});
