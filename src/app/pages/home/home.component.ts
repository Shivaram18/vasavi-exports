import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  currentSlide = 0;
  slides = [
    { 
      title: 'Premium Rice Fields', 
      description: 'Sourced from the finest farms',
      image: '../../../assets/images/bannerImages1.jpeg'
    },
    { 
      title: 'State-of-the-Art Processing', 
      description: 'Modern processing facilities',
      image: '../../../assets/images/bannerImages2.jpeg'
    },
    { 
      title: 'Global Export Network', 
      description: 'Delivering worldwide with excellence',
      image: '../../../assets/images/bannerImages.avif'
    },
    {
      title: 'Quality Assured',
      description: 'Premium quality rice for global markets',
      image: '../../../assets/images/bannerImages4.jpeg'
    }
  ];

  getImageUrl(imagePath: string): string {
    // Encode the filename part to handle spaces and special characters
    const parts = imagePath.split('/');
    const filename = parts[parts.length - 1];
    const encodedFilename = encodeURIComponent(filename);
    return imagePath.replace(filename, encodedFilename);
  }

  countries = [
    'UAE', 'Saudi Arabia', 'USA', 'UK', 'Canada', 'Australia', 
    'France', 'Germany', 'Netherlands', 'Singapore', 'Malaysia'
  ];

  riceVarieties = [
    { name: 'Basmati 1121', description: 'Extra long grain, aromatic' },
    { name: 'Basmati 1509', description: 'Premium quality, long grain' },
    { name: 'Traditional Basmati', description: 'Classic aromatic rice' },
    { name: 'Non-Basmati Rice', description: 'Various grades available' },
    { name: 'Parboiled Rice', description: 'Nutritious and easy to cook' },
    { name: 'Raw Rice', description: 'Fresh, natural grains' }
  ];

  certifications = [
    { name: 'ISO', icon: '✓' },
    { name: 'APEDA', icon: '✓' },
    { name: 'FSSAI', icon: '✓' },
    { name: 'HACCP', icon: '✓' },
    { name: 'SGS', icon: '✓' }
  ];

  ngOnInit() {
    this.startSlider();
  }

  startSlider() {
    setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    }, 3000); // 8 seconds delay
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }
}
