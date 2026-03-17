import { Component, signal, ChangeDetectionStrategy, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { fromEvent } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

// --- UTILITY FUNCTIONS & DATA (Emulating Lucide Icons and Chart Logic) ---

// Helper function to get simple Lucide-like SVG path for the main menu icons
function getIconSvg(name: string, size: number = 22): string {
  const icons: { [key: string]: string } = {
    Home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    BarChart2: '<line x1="18" x2="18" y1="20" y2="10"/><line x1="12" x2="12" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="14"/>',
    Users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' ,
    ShoppingCart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.63h9.72a2 2 0 0 0 2-1.63L23 6H6"/>',
    Package: '<path d="m7.5 4.27a2 2 0 0 1 1.5-1.5L12 2l3 1.5a2 2 0 0 1 1.5 1.5L22 7.03v5.42a2 2 0 0 1-1.07 1.77l-4.2 2.5a2 2 0 0 1-1.85 0L12 18.5l-3.88 2.33a2 2 0 0 1-1.85 0l-4.2-2.5A2 2 0 0 1 2 12.45V7.03z"/><path d="M12 22V12l-4-2.5"/><path d="M12 12l4 2.5v7.5"/>',
    Settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.22a2 2 0 0 1-1.4 1.4L4.9 7.42a2 2 0 0 0-1 3.44l.8.8c.7.7 1.1 1.7 1.1 2.7s-.4 2-.7 2.7l-.8.8a2 2 0 0 0 1 3.44l2.88 1.76a2 2 0 0 0 1.4 1.4v.22a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.22a2 2 0 0 1 1.4-1.4l2.88-1.76a2 2 0 0 0 1-3.44l-.8-.8c-.3-.7-.4-1.7-.4-2.7s.4-2 .7-2.7l.8-.8a2 2 0 0 0-1-3.44l-2.88-1.76a2 2 0 0 1-1.4-1.4V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'
  };
  const path = icons[name] || '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
}

const SALES_DATA = [
  { month: 'Jan', sales: 4000, revenue: 2400, users: 2400 },
  { month: 'Feb', sales: 3000, revenue: 1398, users: 2210 },
  { month: 'Mar', sales: 2000, revenue: 9800, users: 2290 },
  { month: 'Apr', sales: 2780, revenue: 3908, users: 2000 },
  { month: 'May', sales: 1890, revenue: 4800, users: 2181 },
  { month: 'Jun', sales: 2390, revenue: 3800, users: 2500 },
];
const PIE_DATA = [
  { name: 'Electronics', value: 400, color: '#0D6EFD' },
  { name: 'Apparel', value: 300, color: '#6C757D' },
  { name: 'Food', value: 200, color: '#198754' },
  { name: 'Others', value: 100, color: '#FFC107' },
];
const STATS_DATA = [
  { title: 'Total Sales', value: '$45,231', change: '+20.1%', colorClass: 'card-primary', svgPath: '<line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>' },
  { title: 'New Orders', value: '356', change: '+15.3%', colorClass: 'card-secondary', svgPath: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.63h9.72a2 2 0 0 0 2-1.63L23 6H6"/>' },
  { title: 'Total Customers', value: '2,356', change: '+12.5%', colorClass: 'card-success', svgPath: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
  { title: 'Server Load', value: '45%', change: '-0.3%', colorClass: 'card-info', svgPath: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>' },
];
const RECENT_ORDERS = [
  { id: '#2301', customer: 'Alex Johnson', amount: '$420', status: 'Completed', time: '5 minutes ago' },
  { id: '#2302', customer: 'Fatima Ali', amount: '$280', status: 'Processing', time: '12 minutes ago' },
  { id: '#2303', customer: 'Mahmoud Hassan', amount: '$650', status: 'Completed', time: '25 minutes ago' },
  { id: '#2304', customer: 'Sara Khaled', amount: '$190', status: 'Canceled', time: '40 minutes ago' },
];
const ACTIVITY_LOG = [
  { time: '1 min ago', description: 'Updated firewall rules on Server A.', iconPath: '<circle cx="12" cy="12" r="10"/><path d="M10 12l2 2 4-4"/>', colorClass: 'text-primary' },
  { time: '15 min ago', description: 'New user "Jane Doe" registered.', iconPath: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>', colorClass: 'text-secondary' },
  { time: '2 hours ago', description: 'Generated monthly sales report.', iconPath: '<line x1="18" x2="18" y1="20" y2="10"/><line x1="12" x2="12" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="14"/>', colorClass: 'text-success' },
  { time: 'Yesterday', description: 'System backup completed successfully.', iconPath: '<polyline points="21 8 21 21 3 21 3 8"/><rect width="22" height="6" x="1" y="2"/><line x1="10" x2="14" y1="12" y2="12"/>', colorClass: 'text-dark' },
];

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements OnInit {
  private readonly MOBILE_BREAKPOINT = 992; 

  sidebarOpen = signal(false); 
  activeMenu = signal('dashboard');
  public searchTerm = signal(''); 
  
  private currentWindowWidth = signal(window.innerWidth);

  isMobileView = computed(() => this.currentWindowWidth() < this.MOBILE_BREAKPOINT);

  salesData = SALES_DATA;
  pieData = PIE_DATA;
  stats = STATS_DATA;
  recentOrders = RECENT_ORDERS;
  activityLog = ACTIVITY_LOG;

  menuItems = [
    { id: 'dashboard', name: 'Dashboard', iconSvg: getIconSvg('Home') },
    { id: 'analytics', name: 'Analytics', iconSvg: getIconSvg('BarChart2') },
    { id: 'users', name: 'Users', iconSvg: getIconSvg('Users') },
    { id: 'orders', name: 'Orders', iconSvg: getIconSvg('ShoppingCart') },
    { id: 'products', name: 'Products', iconSvg: getIconSvg('Package') },
    { id: 'settings', name: 'Settings', iconSvg: getIconSvg('Settings') },
  ];

  ngOnInit(): void {
    if (typeof window !== 'undefined' && window.innerWidth >= this.MOBILE_BREAKPOINT) {
      this.sidebarOpen.set(true);
    }
    
    if (typeof window !== 'undefined') {
      fromEvent(window, 'resize')
        .pipe(debounceTime(100))
        .subscribe(() => {
          this.currentWindowWidth.set(window.innerWidth);
          if (window.innerWidth < this.MOBILE_BREAKPOINT) {
              this.sidebarOpen.set(false);
          } else if (window.innerWidth >= this.MOBILE_BREAKPOINT) {
              this.sidebarOpen.set(true);
          }
        });
    }
  }

  setSidebarOpen(open: boolean) {
    this.sidebarOpen.set(open);
  }

  setActiveMenu(menu: string) {
    this.activeMenu.set(menu);
  }

  getStatusStyles(status: string): string {
    if (status === 'Completed') return 'bg-success-subtle text-success';
    if (status === 'Processing') return 'bg-warning-subtle text-warning';
    return 'bg-danger-subtle text-danger'; 
  }
}