import { Component } from '@angular/core';
import { DashboardService } from '../../services/dashboard.service';

interface MenuItem {
  icon: string;
  active: boolean;
}

@Component({
  selector: 'app-hospital-sidebar',
  templateUrl: './hospital-sidebar.component.html',
  styleUrls: ['./hospital-sidebar.component.scss']
})
export class HospitalSidebarComponent {
  menuItems: MenuItem[] = [
    { icon: 'users', active: false },
    { icon: 'calendar', active: false },
    { icon: 'stethoscope', active: false },
    { icon: 'file-text', active: true },
    { icon: 'pill', active: false },
    { icon: 'clipboard-list', active: false },
    { icon: 'credit-card', active: false },
    { icon: 'bar-chart-3', active: false },
    { icon: 'settings', active: false },
  ];

  sidebarOpen = false;

  constructor(private dashboardService: DashboardService) {
    // Keep sidebar state synced with service
    this.dashboardService.sidebarOpen$.subscribe(open => {
      this.sidebarOpen = open;
    });
  }

  toggleSidebar() {
    this.dashboardService.toggleSidebar();
  }

  getFaIcon(icon: string): string {
  const map: Record<string, string> = {
    users: 'fas fa-users',
    calendar: 'fas fa-calendar-alt',
    stethoscope: 'fas fa-stethoscope',
    'file-text': 'fas fa-file-alt',
    pill: 'fas fa-pills',
    'clipboard-list': 'fas fa-clipboard-list',
    'credit-card': 'fas fa-credit-card',
    'bar-chart-3': 'fas fa-chart-bar',
    settings: 'fas fa-cog'
  };

  // return mapped class or a fallback icon
  return map[icon] || 'fas fa-question-circle';
}

}
