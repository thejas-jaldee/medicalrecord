import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

interface MenuItem {
  icon: string;
  active: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  // Menu Items (can be shared across components)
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

  // Sidebar state management
  private _sidebarOpen = new BehaviorSubject<boolean>(false);
  sidebarOpen$: Observable<boolean> = this._sidebarOpen.asObservable();

  constructor() {}

  toggleSidebar() {
    this._sidebarOpen.next(!this._sidebarOpen.value);
  }

  closeSidebar() {
    this._sidebarOpen.next(false);
  }

  openSidebar() {
    this._sidebarOpen.next(true);
  }

  // Optional getter for synchronous usage
  get sidebarOpen(): boolean {
    return this._sidebarOpen.value;
  }
}
