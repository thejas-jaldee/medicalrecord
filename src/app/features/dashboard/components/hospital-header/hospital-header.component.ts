import { Component } from '@angular/core';

@Component({
  selector: 'app-hospital-header',
  templateUrl: './hospital-header.component.html',
  styleUrls: ['./hospital-header.component.scss']
})
export class HospitalHeaderComponent {
  hospitalName = 'Vedant Hospital';
  role = 'Admin';
  avatarUrl = '/placeholder.svg';
}
