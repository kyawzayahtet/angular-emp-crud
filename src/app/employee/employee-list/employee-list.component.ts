import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {Observable} from "rxjs";
import {Employee} from "../../model/employee";
import {EmployeeService} from "../../services/employee.service";
import {HttpClientModule} from "@angular/common/http";
import {Router, RouterLink} from "@angular/router";
import { error } from 'console';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterLink],
  providers: [EmployeeService],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.scss'
})
export class EmployeeListComponent {






  constructor(private employeeService:EmployeeService,private router:Router) {
  }
  employee$:Observable<Employee[]>=this.employeeService.employees$;

  createEmployee(){
    this.router.navigateByUrl("/create-employee");
  }
  updateEmployee(id: number|undefined) {
    this.router.navigate(['/update-employee',id as number]);
    //this.router.navigateByUrl(`/update-employee/${id as number}`)
    }
  deleteEmployee(id: number | undefined){
    this.employeeService.deleteEmployee(id as number)
    .subscribe({
      next: data => console.log(data),
      error: err=> console.log(err),
      complete: ()=> this.router.navigate(['/employees'])
    }
    );
  }

}
