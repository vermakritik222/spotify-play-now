import MainContent from '@/app/components/MainContent';
import { currentAlbum, currentTrack } from '@/lib/mock-data';

export default function Home() {
  return <MainContent album={currentAlbum} track={currentTrack} />;
}
