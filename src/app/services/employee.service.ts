import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaderResponse, HttpHeaders} from "@angular/common/http";
import {BehaviorSubject, catchError, map, Observable, of, shareReplay, tap} from "rxjs";
import {Employee} from "../model/employee";


@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  EMPLOYEE_BACKEND_URL="http://localhost:8080/api/employees";

  employeeSubject:BehaviorSubject<Employee[]> = new BehaviorSubject<Employee[]>([]);
  employees$:Observable<Employee[]>=this.employeeSubject.asObservable();

  constructor(private http:HttpClient) {
    this.getAllEmployees()

      .subscribe(data => this.employeeSubject.next(data));
  }

  getEmployeeById(id:number):Observable<Employee>{
    return this.employees$
    .pipe(
      map((emp:Employee[] )=> emp.find((e :Employee)=> e.id === id))
    )as Observable<Employee>;
  }
  getAllEmployees():Observable<Employee[]>{
    return this.http.get<Employee[]>(this.EMPLOYEE_BACKEND_URL)
      .pipe(
        shareReplay(),
        catchError(err =>{
          console.log('Error has been occurred!',err);
          return of();
        })
      );
  }
  createEmployee(employee:Employee):Observable<Employee>{
    const header=new HttpHeaders();
    header.set("Content-Type","application/json");
    return this.http.post(this.EMPLOYEE_BACKEND_URL,employee,
      {headers:header})
      .pipe(
        tap(()=>this.getAllEmployees())
      );
  }

  updateEmployee(id:number,emp:Employee):Observable<Employee>{
    const header=new HttpHeaders();
    header.set("Content-Type","application/json");
    return this.http.put<Employee>(this.EMPLOYEE_BACKEND_URL+'/'+id,emp,
    {headers:header})
    .pipe(
      tap(()=>this.getAllEmployees())
    );
  }

  deleteEmployee(id:number):Observable<any>{
    return this.http.delete(this.EMPLOYEE_BACKEND_URL+'/'+id)
    .pipe(
      tap(()=>this.getAllEmployees())
    );
  }
}
