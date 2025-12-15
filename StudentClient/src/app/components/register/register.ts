import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  email = signal('');
  password = signal('');
  message = signal('');
  error = signal('');

  constructor(
    private service: StudentService,
  ) { }

  register() {
    this.error.set('');
    this.message.set('');

    this.service.register(this.email(), this.password()).subscribe({
      next: () => {
        this.message.set('Registration successful. You can login now.');
      },
      error: (err) => {
        if (Array.isArray(err.error)) {
          this.error.set(err.error[0].description);
        } else {
          this.error.set('Registration failed');
        }
      }
    });
  }

}
