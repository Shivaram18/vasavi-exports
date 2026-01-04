import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface RiceVariety {
  name: string;
  category: string;
  grainLength: string;
  aroma: string;
  brokenPercent: string;
  moisture: string;
  packingSizes: string[];
  origin: string;
  description: string;
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent {
  selectedCategory: string = 'all';
  categories = ['all', 'Basmati', 'Non-Basmati', 'Parboiled', 'Raw'];

  riceVarieties: RiceVariety[] = [
    {
      name: 'Basmati 1121',
      category: 'Basmati',
      grainLength: '8.0-8.5 mm',
      aroma: 'Strong Aromatic',
      brokenPercent: 'Max 5%',
      moisture: 'Max 12%',
      packingSizes: ['5kg', '10kg', '25kg', '50kg'],
      origin: 'India',
      description: 'Extra long grain basmati rice with exceptional aroma and cooking quality. Perfect for biryanis and pulao.'
    },
    {
      name: 'Basmati 1509',
      category: 'Basmati',
      grainLength: '7.5-8.0 mm',
      aroma: 'Strong Aromatic',
      brokenPercent: 'Max 4%',
      moisture: 'Max 12%',
      packingSizes: ['5kg', '10kg', '25kg', '50kg'],
      origin: 'India',
      description: 'Premium long grain basmati rice with excellent elongation and separate grain texture.'
    },
    {
      name: 'Traditional Basmati',
      category: 'Basmati',
      grainLength: '7.0-7.5 mm',
      aroma: 'Natural Aromatic',
      brokenPercent: 'Max 5%',
      moisture: 'Max 12%',
      packingSizes: ['5kg', '10kg', '25kg', '50kg'],
      origin: 'India',
      description: 'Classic basmati rice with authentic aroma and traditional cooking properties.'
    },
    {
      name: 'Sona Masuri',
      category: 'Non-Basmati',
      grainLength: '5.5-6.0 mm',
      aroma: 'Mild Aroma',
      brokenPercent: 'Max 10%',
      moisture: 'Max 14%',
      packingSizes: ['5kg', '10kg', '25kg', '50kg'],
      origin: 'South India',
      description: 'Premium medium grain rice, light and fluffy when cooked, ideal for daily consumption.'
    },
    {
      name: 'Ponni Rice',
      category: 'Non-Basmati',
      grainLength: '5.0-5.5 mm',
      aroma: 'Mild Aroma',
      brokenPercent: 'Max 10%',
      moisture: 'Max 14%',
      packingSizes: ['5kg', '10kg', '25kg', '50kg'],
      origin: 'South India',
      description: 'Popular medium grain rice with good cooking quality and separate grain texture.'
    },
    {
      name: 'Parboiled Rice',
      category: 'Parboiled',
      grainLength: '6.0-6.5 mm',
      aroma: 'Natural',
      brokenPercent: 'Max 8%',
      moisture: 'Max 13%',
      packingSizes: ['10kg', '25kg', '50kg'],
      origin: 'India',
      description: 'Nutritious parboiled rice that retains more nutrients and is easier to cook.'
    },
    {
      name: 'Steam Rice',
      category: 'Parboiled',
      grainLength: '6.0-6.5 mm',
      aroma: 'Natural',
      brokenPercent: 'Max 8%',
      moisture: 'Max 13%',
      packingSizes: ['10kg', '25kg', '50kg'],
      origin: 'India',
      description: 'Steam-treated rice with enhanced nutritional value and cooking properties.'
    },
    {
      name: 'Raw Rice (Long Grain)',
      category: 'Raw',
      grainLength: '6.5-7.0 mm',
      aroma: 'Natural',
      brokenPercent: 'Max 10%',
      moisture: 'Max 14%',
      packingSizes: ['5kg', '10kg', '25kg', '50kg'],
      origin: 'India',
      description: 'Long grain raw rice with natural flavor and texture, suitable for various cuisines.'
    }
  ];

  get filteredVarieties(): RiceVariety[] {
    if (this.selectedCategory === 'all') {
      return this.riceVarieties;
    }
    return this.riceVarieties.filter(v => v.category === this.selectedCategory);
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }
}
