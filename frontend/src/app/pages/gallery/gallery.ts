
import {
  Component,
  ElementRef,
  ViewChild,
  inject,
  isDevMode
} from '@angular/core';

import {
  GalleryApiService
} from '../../services/gallery-api.service';



// LESSON 5 — ASURADON GALLERY

// Information stored for each Gallery post
interface GalleryScreenshot {
  title: string;
  category: string;
  contentRating?: 'sfw' | 'nsfw';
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

  
  // Access Angular's HTTP service

private galleryApi = inject(GalleryApiService);


  // Display the current API connection status
  apiMessage = 'Connecting to ASURADON API...';

  // Run when the Gallery page loads
  

ngOnInit(): void {

  // Use demo Gallery data on the published site
  // until our public backend is ready
  if (!isDevMode()) {
    this.apiMessage =
      'Demo Gallery — live submissions coming later.';
    return;
  }

  // Request approved Gallery posts from Express
  this.galleryApi.getApprovedPosts().subscribe({

    next: (response) => {

      // Convert database posts into Gallery card objects
      const databasePosts: GalleryScreenshot[] =
        response.gallery.map(post => ({
          title: post.title,
          category: post.category,
          uploader: post.uploader,
          description: post.description,
          images: post.images,
          image: post.images?.[0] ?? '',
          characterName: post.characterName,
          settlementName: post.settlementName
        }));

      // Keep our original screenshots
      // and add the MongoDB posts
      this.screenshots = [
        ...this.screenshots,
        ...databasePosts
      ];

      this.apiMessage =
        `MongoDB connected: ${databasePosts.length} post(s) loaded`;
    },

    error: (error) => {
      console.error('Gallery API error:', error);

      this.apiMessage =
        'Database Gallery unavailable. Showing demo screenshots.';
    }

  });
}


  // Gallery categories
  categories = [
    'All',
    'Characters',
    'Buildings',
    'Roleplay',
    'Events',
    'SFW Screenshots',
    'NSFW Screenshots'
  ];

  selectedCategory = 'All';

  // Temporary Gallery records for testing
  screenshots: GalleryScreenshot[] = [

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
      title: 'NSFW Spoiler Test',
      category: 'Roleplay',
      contentRating: 'nsfw',
      image: 'images/gallery/character-01.png',
      uploader: 'ASURADON Demo',
      description: 'Non-explicit image used to test our spoiler feature.'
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
    this.revealedSpoilers.clear();
  }


  get filteredScreenshots(): GalleryScreenshot[] {

    // Show NSFW screenshots only
    if (this.selectedCategory === 'NSFW Screenshots') {
      return this.screenshots.filter(
        screenshot => screenshot.contentRating === 'nsfw'
      );
    }

    // Show all non-explicit screenshots
    if (
      this.selectedCategory === 'All' ||
      this.selectedCategory === 'SFW Screenshots'
    ) {
      return this.screenshots.filter(
        screenshot => screenshot.contentRating !== 'nsfw'
      );
    }

    // Normal categories display SFW screenshots only
    return this.screenshots.filter(
      screenshot =>
        screenshot.category === this.selectedCategory &&
        screenshot.contentRating !== 'nsfw'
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

  // Remember which spoilers were revealed
  revealedSpoilers = new Set<GalleryScreenshot>();

  // First click reveals, second click opens viewer
  handleScreenshotClick(screenshot: GalleryScreenshot): void {

    if (
      screenshot.contentRating === 'nsfw' &&
      !this.revealedSpoilers.has(screenshot)
    ) {
      this.revealedSpoilers.add(screenshot);
      return;
    }

    this.openScreenshot(screenshot);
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
