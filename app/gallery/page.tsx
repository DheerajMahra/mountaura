import { getGalleryImages } from "@/lib/getGalleryImages";
import GalleryPageClient from "@/components/GalleryPageClient";

export default function GalleryPage() {
  const galleryImages = getGalleryImages();

  return <GalleryPageClient galleryImages={galleryImages} />;
}
