import { Routes } from '@angular/router';
import {HomeComponent} from "./home/home.component";
import {NotFoundComponent} from "./not-found/not-found.component";
import {EmployeeListComponent} from "./employee/employee-list/employee-list.component";
import {EmployeeFormComponent} from "./employee/employee-form/employee-form.component";

export const routes: Routes = [

  {
    path:'',component:HomeComponent
  },
  {
    path:'employees',component:EmployeeListComponent
  },
  {
    path:'create-employee',component:EmployeeFormComponent
  },
  {
    path:'update-employee/:id',component:EmployeeFormComponent
  },
  {
    path:'**',component:NotFoundComponent
  }
];
