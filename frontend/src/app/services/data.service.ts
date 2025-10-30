import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../crud/crud.component';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  
  // Base URL for backend API
  private apiUrl = 'http://localhost:3000/api/students';

  constructor(private http: HttpClient) { }

  /*
   * ============================================
   * BACKEND API ENDPOINTS (TO BE IMPLEMENTED)
   * ============================================
   * 
   * 1. GET /api/students
   *    - Get all students
   * 
   * 2. POST /api/students
   *    - Create new student
   * 
   * 3. PUT /api/students/:id
   *    - Update student
   * 
   * 4. DELETE /api/students/:id
   *    - Delete student
   * 
   * 5. POST /api/predict (Optional - for ML)
   *    - Get ML predictions from Python microservice
   * 
   */

  // Get all students
  getStudents(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  // Create student
  createStudent(student: Student): Observable<any> {
    return this.http.post<any>(this.apiUrl, student);
  }

  // Update student
  updateStudent(id: string, student: Student): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, student);
  }

  // Delete student
  deleteStudent(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // Optional: Get ML prediction from Python microservice
  getPrediction(data: any): Observable<any> {
    return this.http.post('http://localhost:3000/api/predict', data);
  }
}
