export interface ApodData {
  date: string;
  explanation: string;
  hdurl?: string;
  media_type: 'image' | 'video';
  service_version: string;
  title: string;
  url: string;
  copyright?: string;
  thumbnail_url?: string;
}

export type RootStackParamList = {
  Tabs: undefined;
  Details: { data: ApodData };
  GalleryList: undefined;
};