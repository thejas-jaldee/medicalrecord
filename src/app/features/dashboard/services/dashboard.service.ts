import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs'; // Import Observable as well

interface MenuItem {
  icon: string;
  active: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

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

  // Initialize sidebarOpen to a default value
  sidebarOpen: boolean = false; 

  private _sidebarOpen = new BehaviorSubject<boolean>(false);
  sidebarOpen$: Observable<boolean> = this._sidebarOpen.asObservable(); // Explicitly type sidebarOpen$

  constructor() { 
   
    this.sidebarOpen$.subscribe((open: boolean) => { 
        this.sidebarOpen = open;
    });
  }
  
  toggleSidebar() {
    this._sidebarOpen.next(!this._sidebarOpen.value);
  }

  closeSidebar() {
    this._sidebarOpen.next(false);
  }

  openSidebar() {
    this._sidebarOpen.next(true);
  }
}
