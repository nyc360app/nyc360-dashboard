import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FooterComponent } from "../footer/footer.component";
import { NavBarComponent } from "../nav-bar/nav-bar.component";

// --- DATA STRUCTURES (Focused on NYC) ---

const NEWS_TAGS = [
  'NYC_GOV', 'WALLSTREET', 'MTA_UPDATE', 'CULTURE', 'SPORTS'
];

const QUICK_TAKES = [
  { 
    category: 'TRANSIT ALERT', 
    headline: 'MTA delays on A/C/E lines due to signal failure in Midtown.', 
    time: '5 min ago',
    color: '#D9534F' // Danger/Red for urgent alert
  },
  { 
    category: 'WALL STREET', 
    headline: 'Tech sector sees Q3 surge, analysts remain cautious.', 
    time: '2 hours ago',
    color: '#198754' // Success/Green
  },
  { 
    category: 'BROADWAY BEAT', 
    headline: 'New show opens to rave reviews in Times Square.', 
    time: 'Yesterday',
    color: '#0D6EFD' // Primary/Blue
  },
];

const LOCAL_BEAT = [
  { title: "Brooklyn's Tech Hub Expansion", source: 'Innovation Report', time: '1 hour ago' },
  { title: 'New policy for Central Park vendors', source: 'City Hall', time: '3 hours ago' },
  { title: 'Foodies flock to Queens Night Market', source: 'Lifestyle', time: '5 hours ago' },
];

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FooterComponent, NavBarComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  // بيانات الشريط العلوي
  currentTime = '12:32 PM EST';
  currentWeather = 'NYC, 16°C Clear';

  // بيانات لوحة الخبر الرئيسي
  mainHeadline = 'Bipartisan Push for Cyber Security Bill Gains Momentum';
  leadSource = 'Sources close to the negotiations indicate a unified front is emerging on critical infrastructure protection, a rarity in modern politics.';
  leadTime = '45 Min Read';
  
  // البيانات الهيكلية
  tags = NEWS_TAGS;
  quickTakes = QUICK_TAKES;
  localBeat = LOCAL_BEAT; // القائمة الجديدة
}