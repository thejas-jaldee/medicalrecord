import { Component } from '@angular/core';
import { DashboardService } from '../../services/dashboard.service';
@Component({
  selector: 'app-hospital-header',
  templateUrl: './hospital-header.component.html',
  styleUrls: ['./hospital-header.component.scss']
})
export class HospitalHeaderComponent {
  hospitalName = 'Vedant Hospital';
  role = 'Admin';
  avatarUrl = '/placeholder.svg';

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