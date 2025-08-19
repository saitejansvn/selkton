import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {
  userData:any={};
  constructor(private titleService:Title) { }

  ngOnInit(): void {
    this.titleService.setTitle('SignUp');
  }
  
  signUp() {
    console.log(this.userData);

  }
}
