import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  timeline = [
    { year: '2020', event: 'Company Founded', description: 'Vasavi Exports was established with a vision to export premium Indian rice worldwide.' },
    { year: '2021', event: 'First Export Shipment', description: 'Successfully completed our first international export to Middle East markets.' },
    { year: '2022', event: 'Quality Certifications', description: 'Achieved ISO, APEDA, FSSAI, and HACCP certifications.' },
    { year: '2023', event: 'Global Expansion', description: 'Expanded to serve customers in over 15 countries across 5 continents.' },
    { year: '2024', event: 'Continued Growth', description: 'Maintained excellence in quality and customer service, becoming a trusted partner.' }
  ];
}
