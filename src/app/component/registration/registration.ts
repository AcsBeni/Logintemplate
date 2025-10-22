import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Apiservice } from '../../services/api.service';

@Component({
  selector: 'app-registration',
  imports: [RouterModule],
  templateUrl: './registration.html',
  styleUrl: './registration.scss'
})
export class Registration {
  constructor(    private api:Apiservice
    ){
    }
  registration(){

  }
} 
