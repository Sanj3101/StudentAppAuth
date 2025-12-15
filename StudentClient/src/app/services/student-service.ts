import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private apiUrl = 'http://localhost:5005/api/students';

  constructor(private http: HttpClient) { }

  // register
  register(email: string, password: string) {
    return this.http.post(
      'http://localhost:5005/api/auth/register',
      { email, password }
    );
  }

  // login
  login(email: string, password: string) {
    return this.http.post<any>(
      'http://localhost:5005/api/auth/login',
      { email, password }
    );
  }

  // header
  private getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: { Authorization: `Bearer ${token}` },
    };
  }

  // crud
  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl, this.getAuthHeaders());
  }

  addStudent(student: Student) {
    return this.http.post<Student>(this.apiUrl, student, this.getAuthHeaders());
  }

  updateStudent(student: Student) {
    return this.http.put(
      `${this.apiUrl}/${student.id}`,
      student,
      this.getAuthHeaders()
    );
  }

  deleteStudent(id: number) {
    return this.http.delete(
      `${this.apiUrl}/${id}`,
      this.getAuthHeaders()
    );
  }
}
