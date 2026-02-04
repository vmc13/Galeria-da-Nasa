import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { subDays } from 'date-fns';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getApodRange } from '../services/api';
import { ApodData, RootStackParamList } from '../types';
import { formatDateDisplay, formatDateForApi } from '../utils/dateUtils';

export default function GalleryScreen() {
  const [list, setList] = useState<ApodData[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    loadGallery();
  }, []);

  const loadGallery = async () => {
    try {
      const today = new Date();
      const thirtyDaysAgo = subDays(today, 30);
      const end = formatDateForApi(today);
      const start = formatDateForApi(thirtyDaysAgo);
      const response = await getApodRange(start, end);
      setList(response.data.reverse());
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: ApodData }) => {
    const imageSource = item.media_type === 'video' && item.thumbnail_url 
      ? { uri: item.thumbnail_url } 
      : { uri: item.url };

    return (
      <TouchableOpacity 
        style={styles.card} 
        activeOpacity={0.7} // Feedback visual ao tocar
        onPress={() => navigation.navigate('Details', { data: item })}
      >
        <View style={styles.imageContainer}>
          <Image source={imageSource} style={styles.thumbnail} resizeMode="cover" />
          {item.media_type === 'video' && (
            <View style={styles.playOverlay}>
              <View style={styles.playButton}>
                <Text style={styles.playIcon}>▶</Text>
              </View>
            </View>
          )}
        </View>
        <View style={styles.info}>
          <Text style={styles.cardDate}>{formatDateDisplay(item.date)}</Text>
          <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#4da6ff" /></View>;

  return (
    <View style={styles.container}>
      <FlatList
        data={list}
        keyExtractor={(item) => item.date}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#050505' },
  center: { flex: 1, backgroundColor: '#050505', justifyContent: 'center', alignItems: 'center' },
  
  listContent: { 
    padding: 16, 
    paddingTop: 10 
  },
  
  card: { 
    flexDirection: 'row', 
    backgroundColor: '#121212', 
    marginBottom: 16, 
    borderRadius: 16, 
    overflow: 'hidden', 
    height: 110,
    borderWidth: 1,
    borderColor: '#1f1f1f'
  },
  imageContainer: { width: 110, height: '100%', position: 'relative' },
  thumbnail: { width: '100%', height: '100%' },
  playOverlay: { 
    ...StyleSheet.absoluteFillObject, 
    backgroundColor: 'rgba(0,0,0,0.3)', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  playButton: {
    width: 30, height: 30, borderRadius: 15, backgroundColor: 'rgba(0,0,0,0.6)', 
    justifyContent: 'center', alignItems: 'center'
  },
  playIcon: { color: '#FFF', fontSize: 12, marginLeft: 2 },
  
  info: { flex: 1, padding: 14, justifyContent: 'center' },
  cardDate: { color: '#4da6ff', fontSize: 12, fontWeight: '600', marginBottom: 6, textTransform: 'uppercase' },
  cardTitle: { color: '#E0E0E0', fontSize: 15, fontWeight: 'bold', lineHeight: 20 },
});