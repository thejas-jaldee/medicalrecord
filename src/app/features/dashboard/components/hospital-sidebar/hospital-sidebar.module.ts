import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HospitalSidebarComponent } from './hospital-sidebar.component';



@NgModule({
  declarations: [HospitalSidebarComponent],
  imports: [
    CommonModule,

    
  ],
  exports: [HospitalSidebarComponent]
})
export class HospitalSidebarModule { }
