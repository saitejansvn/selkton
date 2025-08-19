import { Injectable } from '@angular/core';

import Swal from 'sweetalert2'
import { TYPE } from './Enums/values.constants';
@Injectable({
  providedIn: 'root'
})
export class SharedService {

  constructor() { }

  SuccessAlert(title:string){
    Swal.fire({
      toast: true,
      position: 'bottom-right',
      showConfirmButton: false,
      icon:  TYPE.SUCCESS,
      timerProgressBar:false,
      timer: 5000,
      title: title
    })
  }
  errorAlert(title:string){
    Swal.fire({
      toast: true,
      position: 'bottom-right',
      showConfirmButton: false,
      icon:  TYPE.ERROR,
      timerProgressBar:false,
      timer: 5000,
      title: title
    })
  }

}
