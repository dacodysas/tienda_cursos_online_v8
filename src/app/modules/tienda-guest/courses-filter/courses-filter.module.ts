import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CoursesFilterRoutingModule } from './courses-filter-routing.module';
import { CoursesFilterComponent } from './courses-filter.component';


@NgModule({
  declarations: [
    CoursesFilterComponent
  ],
  imports: [
    CommonModule,
    CoursesFilterRoutingModule
  ]
})
export class CoursesFilterModule { }
