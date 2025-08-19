import { Component, OnDestroy, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-customer',
  templateUrl: './add-customer.component.html',
  styleUrls: ['./add-customer.component.scss']
})
export class AddCustomerComponent implements OnInit,OnDestroy{
  isEdit:boolean=false;
  constructor(public activatedRoute:ActivatedRoute,private titleService:Title){

  }
  ngOnDestroy(): void {
    this.isEdit=false;
  }
  form:any=[];
  
  submit(form:any){
    console.log(form)
  }

  ngOnInit() {
    this.titleService.setTitle('Create Customer');
    this.activatedRoute.paramMap.subscribe((params) => {
    
        let id = params.get('customerId');
        if(id!==null && id !==""){
          console.log(id);
          this.isEdit=true;
        }
      
     
   
    });
  }
}
