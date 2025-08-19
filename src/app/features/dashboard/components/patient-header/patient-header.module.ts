import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientHeaderComponent } from './patient-header.component';


@NgModule({
  declarations: [PatientHeaderComponent],
  imports: [
    CommonModule,
    
  ],
  exports: [PatientHeaderComponent]
})
export class PatientHeaderModule { }
