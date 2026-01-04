import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ProductsComponent } from './pages/products/products.component';
import { QualityComponent } from './pages/quality/quality.component';
import { MarketsComponent } from './pages/markets/markets.component';
import { PackagingComponent } from './pages/packaging/packaging.component';
import { ContactComponent } from './pages/contact/contact.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'quality', component: QualityComponent },
  { path: 'markets', component: MarketsComponent },
  { path: 'packaging', component: PackagingComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' }
];