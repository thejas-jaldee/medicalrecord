import { Component } from '@angular/core';

@Component({
  selector: 'app-visit-scheduling',
  templateUrl: './visit-scheduling.component.html',
  styleUrls: ['./visit-scheduling.component.scss']
})
export class VisitSchedulingComponent {
  selectedTime = '08:40 AM';

  timeSlots = [
    '08:40 AM', '11:30 PM', '02:10 PM', '04:00 PM',
    '08:00 PM', '04:30 PM', '08:00 AM', '04:50 PM'
  ];

  selectedDate = '12 March 2025 (Friday)'; // <-- Use this for binding

  dates = [
    '12 March 2025 (Friday)',
    '13 March 2025 (Saturday)'
  ];

  isDateMenuOpen = false;

  selectTime(time: string) {
    this.selectedTime = time;
  }

  selectDate(date: string) { // <-- Keep only this, no duplicate variable
    this.selectedDate = date;
    this.isDateMenuOpen = false;
  }
}
