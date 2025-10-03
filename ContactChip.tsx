import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';

interface ContactChipProps {
  type: 'phone' | 'email' | 'website';
  value: string;
  disabled?: boolean;
}

const getLabel = (type: ContactChipProps['type']) => {
  switch (type) {
    case 'phone': return 'Call';
    case 'email': return 'Email';
    case 'website': return 'Website';
    default: return '';
  }
};

const getAction = (type: ContactChipProps['type'], value: string) => {
  switch (type) {
    case 'phone': return () => Linking.openURL(`tel:${value}`);
    case 'email': return () => Linking.openURL(`mailto:${value}`);
    case 'website': return () => Linking.openURL(value.startsWith('http') ? value : `https://${value}`);
    default: return () => {};
  }
};

const ContactChip: React.FC<ContactChipProps> = ({ type, value, disabled }) => (
  <TouchableOpacity
    style={[styles.chip, disabled && { opacity: 0.5 }]}
    onPress={disabled ? undefined : getAction(type, value)}
    disabled={disabled}
  >
    <Text style={styles.chipText}>{getLabel(type)}</Text>
    <Text style={styles.chipValue}>{value}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  chip: {
    minWidth: 110,
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#f1f3f6',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    margin: 4,
  },
  chipText: {
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 2,
  },
  chipValue: {
    fontSize: 12,
    color: '#333',
  },
});

export default ContactChip;
