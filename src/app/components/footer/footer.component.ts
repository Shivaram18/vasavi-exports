import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  showDeveloperPopup = false;
  
  // Update this LinkedIn URL with your actual profile link
  linkedinUrl = 'https://www.linkedin.com/in/shivaram-muthyala-190290244/://www.linkedin.com/in/your-profile'; // Edit this link
  
  phoneNumber = '798155052';
  email = 'shivaramm4@gmail.com';
  
  openDeveloperPopup(event?: Event) {
    if (event) {
      event.preventDefault();
    }
    this.showDeveloperPopup = true;
  }
  
  closeDeveloperPopup() {
    this.showDeveloperPopup = false;
  }
}
