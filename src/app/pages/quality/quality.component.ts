import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quality',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quality.component.html',
  styleUrl: './quality.component.scss'
})
export class QualityComponent {
  certifications = [
    {
      name: 'ISO 9001:2015',
      description: 'International Organization for Standardization - Quality Management Systems',
      icon: '✓'
    },
    {
      name: 'APEDA',
      description: 'Agricultural and Processed Food Products Export Development Authority',
      icon: '✓'
    },
    {
      name: 'FSSAI',
      description: 'Food Safety and Standards Authority of India - Food Safety Certification',
      icon: '✓'
    },
    {
      name: 'HACCP',
      description: 'Hazard Analysis Critical Control Point - Food Safety Management System',
      icon: '✓'
    },
    {
      name: 'SGS Inspection',
      description: 'Société Générale de Surveillance - Third-party Quality Inspection',
      icon: '✓'
    }
  ];

  qualityProcess = [
    { step: '1', title: 'Procurement', description: 'Sourcing premium rice from certified farms and reliable suppliers across India.' },
    { step: '2', title: 'Processing', description: 'State-of-the-art processing facilities with modern machinery and technology.' },
    { step: '3', title: 'Testing', description: 'Comprehensive laboratory testing for moisture, broken percentage, purity, and quality parameters.' },
    { step: '4', title: 'Packing', description: 'Hygienic packaging in food-grade materials with proper labeling and documentation.' },
    { step: '5', title: 'Export', description: 'Quality-controlled export with proper documentation and compliance with international standards.' }
  ];
}
