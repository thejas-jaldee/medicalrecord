import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {
   LucideAngularModule, Users, Calendar, FileText, Settings, BarChart3, 
   Stethoscope, Pill, ClipboardList, CreditCard ,Download, Printer, Filter, Plus,ArrowLeft
  } from 'lucide-angular';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    LucideAngularModule.pick({
      Users,
      Calendar,
      FileText,
      Settings,
      BarChart3,
      Stethoscope,
      Pill,
      ClipboardList,
      CreditCard,
      Download, Printer, Filter, Plus,ArrowLeft
    })
  ],
  exports: [LucideAngularModule],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
