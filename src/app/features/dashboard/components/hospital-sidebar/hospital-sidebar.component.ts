import { Component } from '@angular/core';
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
  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
