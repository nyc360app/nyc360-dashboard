import { Component } from '@angular/core';

@Component({
  selector: 'app-nav-bar',
  standalone : true,
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.css']
})
export class NavBarComponent {
  handleSubscribeClick() {
    console.log('Subscribe button clicked!');
  }
}