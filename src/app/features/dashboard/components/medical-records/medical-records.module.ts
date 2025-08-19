import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MedicalRecordsComponent } from './medical-records.component';


@NgModule({
  declarations: [MedicalRecordsComponent],
  imports: [
    CommonModule,
    
  ],
  exports: [MedicalRecordsComponent]
})
export class MedicalRecordsModule { }
