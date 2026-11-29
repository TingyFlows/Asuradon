

import { Component, ElementRef, ViewChild } from '@angular/core';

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

 
  screenshots = [
    {
      title: 'Dark Wuxia Manor',
      category: 'Scenery',
      image: 'images/asuradon-manor-home.webp'
    },
    {
      title: 'Character Portraits',
      category: 'Characters',
      image: 'images/gallery/character-01.png'
    },
    {
      title: 'Player Settlements',
      category: 'Buildings',
      image: 'images/gallery/building-01.png'
    },
    {
      title: 'World and Scenery',
      category: 'Scenery',
      image: 'images/gallery/scenery-01.png'
    },
    {
      title: 'Roleplay Stories',
      category: 'Roleplay',
      image: ''
    },
    {
      title: 'Community Events',
      category: 'Events',
      image: ''
    }
  ];


  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  get filteredScreenshots() {
    if (this.selectedCategory === 'All') {
      return this.screenshots;
    }

    return this.screenshots.filter(
      screenshot =>
        screenshot.category === this.selectedCategory
    );
  }

  // Find the image viewer in the HTML
  @ViewChild('imageDialog')
  imageDialog!: ElementRef<HTMLDialogElement>;

  // Currently selected screenshot
  selectedScreenshot: {
    title: string;
    category: string;
    image: string;
  } | null = null;

  // Open the selected screenshot
  openScreenshot(screenshot: {
    title: string;
    category: string;
    image: string;
  }): void {
    if (!screenshot.image) return;

    this.selectedScreenshot = screenshot;
    this.imageDialog.nativeElement.showModal();
  }

  // Close the image viewer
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
