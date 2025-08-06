import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-user',
  standalone: true,
  templateUrl: './user.html',
  styleUrls: ['./user.sass'],
  imports: [CommonModule],
})
export class UserComponent {
  user = {
    name: 'Nithar',
    active: true,
    id: 1,
    joinedOn: new Date()
  };

  deactivate() {
    this.user.active = false;
  }
}
