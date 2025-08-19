import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SharedService } from '../shared.service';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent implements OnInit {
  userData:any={};
  loginpage:boolean=false;
  constructor(private router:Router,private sharedService:SharedService,private titleService:Title) { }



  ngOnInit(): void {
    this.titleService.setTitle('Forgot-Password');
  }
  

  errorMessage: string | null = null;
  successMessage: string | null = null;

  submit(userData: { email: string; password: string }) {
  
    if (userData.email!==null && userData.email!=='' &&userData.email!==undefined) {
      this.successMessage = 'Forgot Password Mail Sent Successfully';
      this.autoHideMessage('success');
         this.sharedService.SuccessAlert("Mail Sent Successfully");
         this.router.navigate(['']);
      this.errorMessage = null; 
    } else {
      this.errorMessage = 'Invalid UserName';
      this.sharedService.errorAlert("Mail Sending Failed");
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

