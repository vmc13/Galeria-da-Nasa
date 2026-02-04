import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { MediaDisplay } from '../components/MediaDisplay';
import { formatDateDisplay } from '../utils/dateUtils';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

export default function DetailsScreen({ route }: Props) {
  const { data } = route.params;

  return (
    <ScrollView style={styles.container}>
      <MediaDisplay data={data} style={styles.media} />
      <View style={styles.content}>
        <Text style={styles.date}>{formatDateDisplay(data.date)}</Text>
        <Text style={styles.title}>{data.title}</Text>
        <Text style={styles.explanation}>{data.explanation}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  media: { height: 400 },
  content: { padding: 20 },
  date: { color: '#3498db', fontSize: 14, marginBottom: 5 },
  title: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  explanation: { color: '#CCC', fontSize: 16, lineHeight: 24 },
});