import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {Employee} from "../../model/employee";
import {EmployeeService} from "../../services/employee.service";
import {Observable} from "rxjs";
import {HttpClientModule, HttpHeaders} from "@angular/common/http";
import {ActivatedRoute, Router, RouterModule} from "@angular/router";
import e from 'express';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,FormsModule,RouterModule,HttpClientModule],
  providers:[EmployeeService],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.scss'
})
export class EmployeeFormComponent implements OnInit {

  formName!:string;
  switchButton!:boolean;

  formGroup:FormGroup = this.fb.group(

      {
        firstName:['',Validators.required],
        lastName:['',Validators.required],
        email:['',Validators.required]
      }

  )

  constructor(private fb:FormBuilder,
              private employeeService:EmployeeService,
              private router:Router,
              private route:ActivatedRoute) {

  }
  id!:number;
  ngOnInit(): void {
    // const id = parseInt( this.route.snapshot?.paramMap?.get(
    //   'id'
    // ) as string);
    
    this.route.paramMap.subscribe(value =>this.id = parseInt(value.get('id') as string));
    if(this.id){
      this.switchButton=true;
      let employee:Employee ={};
      this.formName = 'Employee Update Form';
      this.employeeService.getEmployeeById(this.id)
      .subscribe(data =>{employee = data;
        this.formGroup = this.fb.group({
          firstName:[employee.firstName],
          lastName:[employee.lastName],
          email:[employee.email]
        })
      } );
      
    }
    else{
      this.formName = "Employee Form";
    }
  }
  saveEmployee(){

    const employee:Employee = {...this.formGroup.value};
    this.employeeService.createEmployee(employee)
      .subscribe(
        {
          next: data=>console.log(data),
          error:err=>console.log(err),
          complete:()=> this.router.navigateByUrl("/employees")
        }
      );

  }
  updateEmployee(){
    const emp:Employee={...this.formGroup.value};
    this.employeeService
    .updateEmployee(this.id,emp)
    .subscribe(
      {
        next:data =>console.log(data),
        error:errr=>console.log(errr),
        complete:()=>this.router.navigate([''])

      }
    );
  }


}
