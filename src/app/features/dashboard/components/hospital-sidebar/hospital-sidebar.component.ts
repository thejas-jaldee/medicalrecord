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
    // Subscribe to shared service state
    this.dashboardService.sidebarOpen$.subscribe(open => {
      this.sidebarOpen = open;
    });
  }
  toggleSidebar() {
    //this.sidebarOpen = !this.sidebarOpen;
    this.dashboardService.toggleSidebar();
  }
}
