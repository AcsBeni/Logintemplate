import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-message',
  imports: [],
  templateUrl: './message.html',
  styleUrl: './message.scss'
})
export class Message implements OnInit{
  @Input() severity:String = "info"
  @Input() title:String = ""
  @Input() message:String=''

  icon: string =''

  ngOnInit(): void {
    switch(this.severity){
      case 'info':{
        this.icon = "bi bi-info-circle"
        break;
      }
      case 'warning':{
        this.icon = "bi bi-radioactive"
        break;
      }
      case 'danger':{
        this.icon = "bi bi-x-circle"
        break;
      }
      case 'success':{
        this.icon = "bi bi-check-circle"
        break;
      }
      default:{
        this.icon = "bi bi-patch-question"
        break
      }
    }
  }


}
