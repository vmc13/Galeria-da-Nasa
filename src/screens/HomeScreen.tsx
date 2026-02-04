import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator, Alert, SafeAreaView, StatusBar } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons'; 
import { getApodByDate } from '../services/api';
import { ApodData } from '../types';
import { MediaDisplay } from '../components/MediaDisplay';
import { formatDateForApi, formatDateDisplay } from '../utils/dateUtils';

export default function HomeScreen() {
  const [data, setData] = useState<ApodData | null>(null);
  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const fetchData = async (selectedDate: Date) => {
    setLoading(true);
    try {
      const formattedDate = formatDateForApi(selectedDate);
      const response = await getApodByDate(formattedDate);
      setData(response.data);
    } catch (error) {
      Alert.alert('Ops!', 'Não conseguimos buscar a imagem de hoje.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(new Date());
  }, []);

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowPicker(false);
    if (selectedDate) {
      setDate(selectedDate);
      fetchData(selectedDate);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header Personalizado */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerSubtitle}>Bem-vindo ao espaço</Text>
            <Text style={styles.headerTitle}>Astronomia do Dia</Text>
          </View>
          <TouchableOpacity style={styles.dateButton} onPress={() => setShowPicker(true)}>
            <Ionicons name="calendar" size={20} color="#FFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.dateDisplay}>
           <Text style={styles.dateText}>{formatDateDisplay(formatDateForApi(date))}</Text>
        </View>

        {showPicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            maximumDate={new Date()}
            onChange={onDateChange}
          />
        )}

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#4da6ff" />
            <Text style={styles.loadingText}>Buscando no universo...</Text>
          </View>
        ) : data ? (
          <View style={styles.card}>
            <MediaDisplay data={data} style={styles.media} />
            
            <View style={styles.cardContent}>
              <Text style={styles.title}>{data.title}</Text>
              
              <View style={styles.divider} />
              
              <Text style={styles.explanation}>{data.explanation}</Text>
              
              {data.copyright && (
                <View style={styles.copyrightBadge}>
                  <Text style={styles.copyrightText}>© {data.copyright}</Text>
                </View>
              )}
            </View>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#050505' },
  scrollContent: { paddingBottom: 40 },
  
  header: {
    paddingHorizontal: 24,
    paddingTop: 40, // Espaço extra para ficar longe da borda superior
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerSubtitle: { color: '#888', fontSize: 14, textTransform: 'uppercase', letterSpacing: 1 },
  headerTitle: { color: '#FFF', fontSize: 28, fontWeight: 'bold' },
  
  dateButton: {
    backgroundColor: '#1E1E1E',
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333'
  },
  dateDisplay: { paddingHorizontal: 24, marginBottom: 20 },
  dateText: { color: '#4da6ff', fontSize: 16, fontWeight: '600' },

  loadingContainer: { marginTop: 50, alignItems: 'center' },
  loadingText: { color: '#666', marginTop: 10 },

  // Estilo do Card Principal
  card: {
    backgroundColor: '#121212',
    marginHorizontal: 16,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1f1f1f',
  },
  media: { height: 300, width: '100%' },
  cardContent: { padding: 24 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#FFF', marginBottom: 16, lineHeight: 30 },
  divider: { height: 1, backgroundColor: '#222', marginBottom: 16 },
  explanation: { color: '#BBB', fontSize: 16, lineHeight: 26, textAlign: 'justify' },
  
  copyrightBadge: {
    alignSelf: 'flex-start',
    marginTop: 20,
    backgroundColor: '#1E1E1E',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  copyrightText: { color: '#666', fontSize: 12, fontWeight: 'bold' }
});