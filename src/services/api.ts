import axios from 'axios';
import { ApodData } from '../types';

const API_KEY = 'GVo4vNXe3g0RLKnqwg7Hv3ha4boq3NzEeHlpBX4M'; 
const BASE_URL = 'https://api.nasa.gov/planetary/apod';

export const nasaApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

export const getApodByDate = async (date: string) => {
  return nasaApi.get<ApodData>('', { 
    params: { 
      date,
      thumbs: true
    } 
  });
};

export const getApodRange = async (startDate: string, endDate: string) => {
  return nasaApi.get<ApodData[]>('', { 
    params: { 
      start_date: startDate, 
      end_date: endDate,
      thumbs: true
    } 
  });
};