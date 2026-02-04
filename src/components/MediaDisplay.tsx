import React from 'react';
import { Image, View, Text, StyleSheet, Linking, TouchableOpacity } from 'react-native';
import { ApodData } from '../types';

interface Props {
  data: ApodData;
  style?: any;
}

export const MediaDisplay: React.FC<Props> = ({ data, style }) => {
  if (data.media_type === 'video') {
    return (
      <View style={[styles.videoContainer, style]}>
        <Text style={styles.videoText}>📹 Conteúdo em Vídeo</Text>
        <TouchableOpacity onPress={() => Linking.openURL(data.url)} style={styles.button}>
          <Text style={styles.buttonText}>Assistir no Navegador</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <Image 
      source={{ uri: data.url }} 
      style={[styles.image, style]} 
      resizeMode="cover" 
    />
  );
};

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: 300,
    backgroundColor: '#1a1a1a',
  },
  videoContainer: {
    width: '100%',
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2c3e50',
  },
  videoText: {
    color: '#FFF',
    fontSize: 18,
    marginBottom: 10,
  },
  button: {
    padding: 10,
    backgroundColor: '#3498db',
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
  }
});