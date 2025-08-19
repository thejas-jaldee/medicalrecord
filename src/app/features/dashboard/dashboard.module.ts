import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard.component';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { HospitalHeaderModule } from './components/hospital-header/hospital-header.module';
import { HospitalSidebarModule } from './components/hospital-sidebar/hospital-sidebar.module';
import { MedicalRecordsModule } from './components/medical-records/medical-records.module';
import { PatientHeaderModule } from './components/patient-header/patient-header.module';
import { VisitSchedulingModule } from './components/visit-scheduling/visit-scheduling.module';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {path:'', component: DashboardComponent}
];

@NgModule({
  declarations: [
    DashboardComponent,
    
    
  ],
  imports: [
    CommonModule,
    FormsModule,
    FontAwesomeModule,
    HospitalHeaderModule, 
    HospitalSidebarModule,
    MedicalRecordsModule,
    PatientHeaderModule,
    VisitSchedulingModule,
    RouterModule.forChild(routes)
  ],
  exports: [
  DashboardComponent
    
  ]
})
export class DashboardModule { }
