import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VisitSchedulingComponent } from './visit-scheduling.component';


@NgModule({
  declarations: [VisitSchedulingComponent],
  imports: [
    CommonModule,

  ],
  exports: [VisitSchedulingComponent]
})
export class VisitSchedulingModule { }
