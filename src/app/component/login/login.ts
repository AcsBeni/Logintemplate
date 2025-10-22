import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Apiservice } from '../../services/api.service';


@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  constructor(    private api:Apiservice
  ){
  }
  login(){}
}
