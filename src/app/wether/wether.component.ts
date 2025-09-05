import { Component } from '@angular/core';
import { UserService } from '../services/user.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';

@Component({
  selector: 'app-wether',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './wether.component.html',
  styleUrls: ['./wether.component.css']  
})
export class WetherComponent {

  city: string = '';
  wetherData: any;
  errorMessage: string = '';

  constructor(private wetherService: UserService) {}

  getWether() {
    this.wetherService.getwether(this.city).subscribe({
      next: (data) => {
        this.wetherData = data;
        this.errorMessage = '';
      },
      error: () => {
        this.errorMessage = "City is not found";
        this.wetherData = null;
      }
    });
  }

}