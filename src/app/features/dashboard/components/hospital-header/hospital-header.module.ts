import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HospitalHeaderComponent } from './hospital-header.component';



@NgModule({
  declarations: [HospitalHeaderComponent],
  imports: [
    CommonModule,
   
  ],
  exports: [HospitalHeaderComponent]
})
export class HospitalHeaderModule { }
