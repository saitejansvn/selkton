import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SharedService } from '../shared.service';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  userData:any={};
  loginpage:boolean=false;
  constructor(private router:Router,private sharedService:SharedService,private titleService:Title) { }

  ngOnInit(): void {
    this.titleService.setTitle('Login');
  }

  errorMessage: string | null = null;
  successMessage: string | null = null;

  login(userData: { email: string; password: string }) {
  
    if (userData.email === 'test@example.com' && userData.password === 'password') {
    //  this.successMessage = 'Login successful!';
      this.autoHideMessage('success');
      this.sharedService.SuccessAlert("Admin loggedIn Successfully");
      this.router.navigate(['dashboard'])
      this.errorMessage = null; 
    } else {
      this.errorMessage = 'Invalid UserName or Password.';
      this.autoHideMessage('error');
      this.successMessage = null; 
    }
  }
  autoHideMessage(type: 'success' | 'error') {
    setTimeout(() => {
      if (type === 'success') {
        this.successMessage = null;
      } else if (type === 'error') {
        this.errorMessage = null;
      }
    }, 3000); 
  }

  
isloginPage(){
this.loginpage=true;
}

}
