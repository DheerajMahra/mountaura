import { getGalleryImages } from "@/lib/getGalleryImages";
import HomeClient from "@/components/HomeClient";

export default function Home() {
  const galleryImages = getGalleryImages();

  return <HomeClient galleryImages={galleryImages} />;
}
