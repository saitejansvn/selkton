import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-customer-info',
  templateUrl: './customer-info.component.html',
  styleUrls: ['./customer-info.component.scss']
})
export class CustomerInfoComponent implements OnInit {


  constructor(private titleService:Title){}
  ngOnInit(): void {
    this.titleService.setTitle('Customers-List');
  }
  deleteCustomer(){
    alert("delete")
  }
}
