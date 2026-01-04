import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-packaging',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './packaging.component.html',
  styleUrl: './packaging.component.scss'
})
export class PackagingComponent {
  packingSizes = [
    { size: '5kg', description: 'Ideal for retail and small orders' },
    { size: '10kg', description: 'Popular for household and small businesses' },
    { size: '25kg', description: 'Standard bulk packaging option' },
    { size: '50kg', description: 'Large bulk orders and wholesale' }
  ];

  containerTypes = [
    {
      type: '20ft Container',
      capacity: '18-20 MT',
      dimensions: '6.0m × 2.4m × 2.6m',
      description: 'Ideal for smaller orders and testing new markets',
      advantages: ['Cost-effective for small shipments', 'Faster loading and unloading', 'Flexible for mixed products']
    },
    {
      type: '40ft Container',
      capacity: '25-27 MT',
      dimensions: '12.0m × 2.4m × 2.6m',
      description: 'Most popular option for bulk orders',
      advantages: ['Best value for medium to large orders', 'Optimized shipping costs', 'Suitable for most destinations']
    },
    {
      type: '40ft High Cube',
      capacity: '28-30 MT',
      dimensions: '12.0m × 2.4m × 2.9m',
      description: 'Maximum capacity for large shipments',
      advantages: ['Highest volume capacity', 'Reduced cost per unit', 'Ideal for established trade routes']
    }
  ];

  deliveryTimelines = [
    { region: 'Middle East (UAE, Saudi Arabia)', timeline: '15-20 days', port: 'Dubai, Jeddah' },
    { region: 'Europe (UK, Germany, France)', timeline: '25-30 days', port: 'London, Hamburg, Le Havre' },
    { region: 'North America (USA, Canada)', timeline: '30-35 days', port: 'New York, Toronto' },
    { region: 'Australia', timeline: '20-25 days', port: 'Sydney, Melbourne' },
    { region: 'Southeast Asia', timeline: '15-20 days', port: 'Singapore, Port Klang' }
  ];

  incoterms = [
    {
      term: 'FOB (Free On Board)',
      description: 'We deliver the goods to the port of shipment. Buyer is responsible for shipping and insurance.'
    },
    {
      term: 'CIF (Cost, Insurance, and Freight)',
      description: 'We cover the cost, insurance, and freight to the destination port. Buyer handles import clearance.'
    },
    {
      term: 'EXW (Ex Works)',
      description: 'Buyer collects goods from our facility and handles all shipping and documentation.'
    }
  ];
}
