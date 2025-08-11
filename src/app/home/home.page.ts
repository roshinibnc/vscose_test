import { Component } from '@angular/core';
import { WaveService } from '../services/wave.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone:false,
})
export class HomePage {
  balance: any;

  constructor(private wave: WaveService) {}

  checkBalance() {
    this.wave.getBalance().subscribe({
      next: (res) => this.balance = res,
      error: (err) => console.error('Error:', err)
    });
  }

  sendMoney() {
    this.wave.sendPayout('+221700000000', 5000, 'XOF').subscribe({
      next: (res) => console.log('Payout Successful:', res),
      error: (err) => console.error('Payout Error:', err)
    });
  }
}
