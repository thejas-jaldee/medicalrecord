import { Component } from '@angular/core';

@Component({
  selector: 'app-medical-records',
  templateUrl: './medical-records.component.html',
  styleUrls: ['./medical-records.component.scss']
})
export class MedicalRecordsComponent {
      activeTab: 'services' | 'medical-records' = 'services';
      servicesData = [
    { service: 'Service 1', doctor: 'Dr. Hari Krishnan', nurse: 'Devika', status: 'Pending', statusColor: 'warning' },
    { service: 'Service 2', doctor: 'Dr. Hari Krishnan', nurse: 'Devika', status: 'Completed', statusColor: 'success' },
    { service: 'Service 3', doctor: 'Dr. Hari Krishnan', nurse: 'Devika', status: 'Completed', statusColor: 'success' }
  ];

  medicalRecordsData = [
    { category: 'Chief Complaint', status: 'completed', notes: ['Follow-up check: Blood glucose showing improvement. Continuing current treatment plan.'] },
    { category: 'Vital Signs', status: 'completed', notes: ['Pulse Rate: 78', 'Respiration: 16', 'Temperature in °F: 98.6', 'Blood Pressure (Systolic): 120', 'Blood Pressure (Diastolic): 80'] },
    { category: 'Medications', status: 'pending', notes: ['Follow-up check: Blood glucose showing improvement. Continuing current treatment plan.'] },
    { category: 'IP Services', status: 'pending', notes: ['Follow-up check: Blood glucose showing improvement. Continuing current treatment plan.'] }
  ];

  setActiveTab(tab: 'services' | 'medical-records') {
    this.activeTab = tab;
  }
}
