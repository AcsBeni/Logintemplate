import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {  RouterModule } from '@angular/router';
import { Navitem } from '../../interfaces/navitem';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {
   navItems: Navitem[] = [];

  ngOnInit(): void {
    this.setupMenu();
  }

  setupMenu() {
    this.navItems = [             
      { name: 'Home', url: '/main', icon: 'bi bi-house-fill' },
      { name: 'Login', url: '/login', icon: 'bi bi-box-arrow-in-right' },
      { name: 'Registration', url: '/registration', icon: 'bi bi-person-add' }
    ];
  }

}
