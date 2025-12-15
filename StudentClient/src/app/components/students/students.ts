import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student-service';
import { Student } from '../../models/student';
import { Router } from '@angular/router';

@Component({
  selector: 'app-students',
  imports: [CommonModule, FormsModule],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {
  students = signal<Student[]>([]);
  selectedStudent = signal<Student>({
    id: 0,
    name: '',
    class: '',
    section: '',
  });

  constructor(private router: Router,private service: StudentService) {
    this.loadStudents();
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  loadStudents() {
    this.service.getStudents().subscribe((data) => {
      this.students.set(data);
    });
  }

  saveStudent() {
    const s = this.selectedStudent();

    if (s.id === 0) {
      this.service.addStudent(s).subscribe(() => this.loadStudents());
    } else {
      this.service.updateStudent(s).subscribe(() => this.loadStudents());
    }

    this.resetForm();
  }

  editStudent(student: Student) {
    this.selectedStudent.set({ ...student });
  }

  deleteStudent(id: number) {
    this.service.deleteStudent(id).subscribe(() => this.loadStudents());
  }

  resetForm() {
    this.selectedStudent.set({
      id: 0,
      name: '',
      class: '',
      section: '',
    });
  }
}