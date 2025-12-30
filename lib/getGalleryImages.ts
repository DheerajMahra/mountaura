import fs from "fs";
import path from "path";

export interface GalleryImage {
  url: string;
  title: string;
  category: string;
}

// Map filename patterns to categories
function getCategory(filename: string): string {
  const lowerName = filename.toLowerCase();
  
  if (lowerName.includes("view") || lowerName.includes("balcony") || lowerName.includes("morning") || lowerName.includes("hero")) {
    return "Views";
  }
  if (lowerName.includes("room") || lowerName.includes("deluxe") || lowerName.includes("bathroom") || lowerName.includes("suite")) {
    return "Rooms";
  }
  if (lowerName.includes("resturant") || lowerName.includes("restaurant") || lowerName.includes("dining")) {
    return "Dining";
  }
  if (lowerName.includes("hotel") || lowerName.includes("parking") || lowerName.includes("surround")) {
    return "Property";
  }
  
  return "Gallery";
}

// Convert filename to readable title
function getTitle(filename: string): string {
  // Remove extension
  const name = filename.replace(/\.(jpeg|jpg|png|webp|avif|gif)$/i, "");
  
  // Replace underscores and hyphens with spaces
  // Remove trailing numbers like _1, -1
  const cleaned = name
    .replace(/[-_]/g, " ")
    .replace(/\s+\d+$/, "")
    .trim();
  
  // Capitalize each word
  return cleaned
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export function getGalleryImages(): GalleryImage[] {
  const galleryDir = path.join(process.cwd(), "public/images/gallery");
  
  try {
    const files = fs.readdirSync(galleryDir);
    
    const imageExtensions = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"];
    
    const images = files
      .filter(file => {
        const ext = path.extname(file).toLowerCase();
        return imageExtensions.includes(ext);
      })
      .map(file => ({
        url: `/images/gallery/${file}`,
        title: getTitle(file),
        category: getCategory(file)
      }))
      // Sort by category for better display
      .sort((a, b) => {
        const categoryOrder = ["Views", "Rooms", "Dining", "Property", "Gallery"];
        return categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category);
      });
    
    return images;
  } catch (error) {
    console.error("Error reading gallery directory:", error);
    return [];
  }
}

