
import { Component, ElementRef, ViewChild } from '@angular/core';

// Describes the information in one Gallery post
interface GalleryScreenshot {
  title: string;
  category: string;
  image: string;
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
      uploader: 'ASURADON Demo',
      settlementName: 'Example Settlement',
      description: 'A player-built settlement in Conan Exiles.'
    },
    {
      title: 'World and Scenery',
      category: 'Scenery',
      image: 'images/gallery/scenery-01.png',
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

  // Reference to the existing image viewer
  @ViewChild('imageDialog')
  imageDialog!: ElementRef<HTMLDialogElement>;

  selectedScreenshot: GalleryScreenshot | null = null;

  // Open the image viewer
  openScreenshot(screenshot: GalleryScreenshot): void {
    if (!screenshot.image) return;

    this.selectedScreenshot = screenshot;
    this.imageDialog.nativeElement.showModal();
  }

  // Close the image viewer
  closeScreenshot(): void {
    this.imageDialog.nativeElement.close();
    this.selectedScreenshot = null;
  }

  // Close when clicking outside the image
  onDialogClick(event: MouseEvent): void {
    if (event.target === this.imageDialog.nativeElement) {
      this.closeScreenshot();
    }
  }
}
