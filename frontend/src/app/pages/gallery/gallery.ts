
import { Component, ElementRef, ViewChild } from '@angular/core';

// LESSON 5 — ASURADON GALLERY

// Information stored for each Gallery post
interface GalleryScreenshot {
  title: string;
  category: string;
  image: string;
  images?: string[];
  uploader: string;
  description: string;
  characterName?: string;
  settlementName?: string;
}

@Component({
  selector: 'app-gallery',
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css'
})
export class Gallery {

  // Gallery categories
  categories = [
    'All',
    'Characters',
    'Scenery',
    'Buildings',
    'Roleplay',
    'Events'
  ];

  selectedCategory = 'All';

  // Temporary Gallery records for testing
  screenshots: GalleryScreenshot[] = [
    {
      title: 'Dark Wuxia Manor',
      category: 'Scenery',
      image: 'images/asuradon-manor-home.webp',
      uploader: 'ASURADON Demo',
      description: 'A glimpse into the world of ASURADON.'
    },
    {
      title: 'Character Portraits',
      category: 'Characters',
      image: 'images/gallery/character-01.png',
      uploader: 'ASURADON Demo',
      characterName: 'Example Character',
      description: 'A portrait from the world of ASURADON.'
    },
    {
      title: 'Player Settlements',
      category: 'Buildings',
      image: 'images/gallery/building-01.png',
      images: [
        'images/gallery/building-01.png',
        'images/gallery/asuradonbuilding01.png'
      ],
      uploader: 'ASURADON Demo',
      settlementName: 'Example Settlement',
      description: 'A player-built settlement in Conan Exiles.'
    },
    {
      title: 'World and Scenery',
      category: 'Scenery',
      image: 'images/gallery/scenery-01.jpg',
      uploader: 'ASURADON Demo',
      description: 'A view of the wilderness.'
    },
    {
      title: 'Roleplay Stories',
      category: 'Roleplay',
      image: '',
      uploader: 'ASURADON Demo',
      description: 'Memorable roleplay moments.'
    },
    {
      title: 'Community Events',
      category: 'Events',
      image: '',
      uploader: 'ASURADON Demo',
      description: 'Gatherings and adventures.'
    }
  ];

  // Filter screenshots by category
  selectCategory(category: string): void {
    this.selectedCategory = category;
  }

  get filteredScreenshots(): GalleryScreenshot[] {
    if (this.selectedCategory === 'All') {
      return this.screenshots;
    }

    return this.screenshots.filter(
      screenshot => screenshot.category === this.selectedCategory
    );
  }

  // Reference to the HTML image viewer
  @ViewChild('imageDialog')
  imageDialog!: ElementRef<HTMLDialogElement>;

  // Currently selected Gallery post
  selectedScreenshot: GalleryScreenshot | null = null;

  // Current image position within the album
  currentImageIndex = 0;

  // Get every image in the selected album
  get albumImages(): string[] {
    if (!this.selectedScreenshot) {
      return [];
    }

    const images = this.selectedScreenshot.images;

    if (images && images.length > 0) {
      return images;
    }

    return this.selectedScreenshot.image
      ? [this.selectedScreenshot.image]
      : [];
  }

  // Get the currently displayed image
  get activeImage(): string {
    return this.albumImages[this.currentImageIndex] ?? '';
  }

  // Move to the next image
  nextImage(): void {
    const total = this.albumImages.length;

    if (total > 0) {
      this.currentImageIndex =
        (this.currentImageIndex + 1) % total;
    }
  }

  // Move to the previous image
  previousImage(): void {
    const total = this.albumImages.length;

    if (total > 0) {
      this.currentImageIndex =
        (this.currentImageIndex - 1 + total) % total;
    }
  }

  // Open the enlarged screenshot viewer
  openScreenshot(screenshot: GalleryScreenshot): void {
    if (!screenshot.image) {
      return;
    }

    this.selectedScreenshot = screenshot;
    this.currentImageIndex = 0;

    this.imageDialog.nativeElement.showModal();
  }

  // Close the screenshot viewer
  closeScreenshot(): void {
    this.imageDialog.nativeElement.close();
    this.selectedScreenshot = null;
  }

  // Close when clicking the dark background
  onDialogClick(event: MouseEvent): void {
    if (event.target === this.imageDialog.nativeElement) {
      this.closeScreenshot();
    }
  }
}
