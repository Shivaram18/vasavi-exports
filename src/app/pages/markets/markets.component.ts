import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Market {
  country: string;
  flag: string;
  description: string;
  port?: string;
}

@Component({
  selector: 'app-markets',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './markets.component.html',
  styleUrl: './markets.component.scss'
})
export class MarketsComponent {
  markets: Market[] = [
    { country: 'United Arab Emirates', flag: '🇦🇪', description: 'One of our largest export destinations', port: 'Dubai, Jebel Ali' },
    { country: 'Saudi Arabia', flag: '🇸🇦', description: 'Strong demand for premium basmati rice', port: 'Jeddah, Dammam' },
    { country: 'United States', flag: '🇺🇸', description: 'Growing market for authentic Indian rice', port: 'New York, Los Angeles' },
    { country: 'United Kingdom', flag: '🇬🇧', description: 'Established market with loyal customer base', port: 'London, Liverpool' },
    { country: 'Canada', flag: '🇨🇦', description: 'Premium quality rice for diverse communities', port: 'Toronto, Vancouver' },
    { country: 'Australia', flag: '🇦🇺', description: 'Quality-focused market with high standards', port: 'Sydney, Melbourne' },
    { country: 'France', flag: '🇫🇷', description: 'Growing demand for specialty rice varieties', port: 'Le Havre, Marseille' },
    { country: 'Germany', flag: '🇩🇪', description: 'Appreciation for premium quality products', port: 'Hamburg, Bremen' },
    { country: 'Netherlands', flag: '🇳🇱', description: 'Strategic hub for European distribution', port: 'Rotterdam, Amsterdam' },
    { country: 'Singapore', flag: '🇸🇬', description: 'Gateway to Southeast Asian markets', port: 'Singapore' },
    { country: 'Malaysia', flag: '🇲🇾', description: 'Strong demand for various rice types', port: 'Port Klang, Penang' }
  ];

  containerCapacity = [
    { type: '20ft Container', capacity: '18-20 MT', description: 'Ideal for smaller orders' },
    { type: '40ft Container', capacity: '25-27 MT', description: 'Most popular option for bulk orders' },
    { type: '40ft High Cube', capacity: '28-30 MT', description: 'Maximum capacity for large shipments' }
  ];

  exportPackaging = [
    'Jute bags (50kg)',
    'PP woven bags (25kg, 50kg)',
    'Vacuum-packed bags (5kg, 10kg)',
    'Retail packs (1kg, 2kg, 5kg)',
    'Private labeling available'
  ];
}
