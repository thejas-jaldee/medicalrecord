import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Home, Settings, Users, Calendar, Stethoscope, FileText,Pill, ClipboardList,CreditCard, BarChart3, Download, 
  Printer,  
  Plus,      
  Filter ,ArrowLeft, X, Menu, Bell } from 'lucide-angular';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { HospitalHeaderComponent } from './components/hospital-header/hospital-header.component';
import { HospitalSidebarComponent } from './components/hospital-sidebar/hospital-sidebar.component';
import { PatientHeaderComponent } from './components/patient-header/patient-header.component';
import { VisitSchedulingComponent } from './components/visit-scheduling/visit-scheduling.component';
import { MedicalRecordsComponent } from './components/medical-records/medical-records.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    DashboardComponent,
    HospitalHeaderComponent,
    HospitalSidebarComponent,
    PatientHeaderComponent,
    VisitSchedulingComponent,
    MedicalRecordsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    DashboardRoutingModule,
    LucideAngularModule.pick({ Home, Settings, Users, Calendar, Stethoscope, FileText,Pill, ClipboardList,CreditCard, BarChart3, Printer, Download ,
  Plus,  
  ArrowLeft,    
  Filter,X ,Menu, Bell  }) 
  ],
  exports: [
    HospitalSidebarComponent ,
    
  ]
})
export class DashboardModule { }
