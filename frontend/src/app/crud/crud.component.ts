import { Component, OnInit } from '@angular/core';
import { DataService } from '../services/data.service';

// Interface to define the structure of a Student
export interface Student {
  _id?: string;
  name: string;
  email: string;
  age: number;
}

@Component({
  selector: 'app-crud',
  templateUrl: './crud.component.html',
  styleUrls: ['./crud.component.css']
})
export class CrudComponent implements OnInit {
  
  // Store all students
  students: Student[] = [];
  
  // Form object for Create/Update
  studentForm: Student = {
    name: '',
    email: '',
    age: 0
  };
  
  // Track if editing
  isEditing: boolean = false;
  editingId: string = '';
  
  // Message display
  message: string = '';
  messageType: 'success' | 'error' = 'success';

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    // Load students when component starts
    this.loadStudents();
  }

  // Load all students from backend
  loadStudents(): void {
    this.dataService.getStudents().subscribe({
      next: (response: any) => {
        // Backend returns { success, count, data: [...] }
        this.students = response.data || response;
        console.log('Students loaded:', this.students);
      },
      error: (error: any) => {
        console.error('Error loading students:', error);
        this.showMessage('Error loading students', 'error');
      }
    });
  }

  // Create new student
  createStudent(): void {
    if (this.validateForm()) {
      this.dataService.createStudent(this.studentForm).subscribe({
        next: (data: any) => {
          this.showMessage('✓ Student created successfully!', 'success');
          this.loadStudents();
          this.resetForm();
        },
        error: (error: any) => {
          this.showMessage('✗ Error creating student', 'error');
        }
      });
    }
  }

  // Edit student
  editStudent(student: Student): void {
    this.isEditing = true;
    this.editingId = student._id || '';
    this.studentForm = { ...student };
  }

  // Update student
  updateStudent(): void {
    if (this.validateForm() && this.editingId) {
      this.dataService.updateStudent(this.editingId, this.studentForm).subscribe({
        next: (data: any) => {
          this.showMessage('✓ Student updated successfully!', 'success');
          this.loadStudents();
          this.resetForm();
        },
        error: (error: any) => {
          this.showMessage('✗ Error updating student', 'error');
        }
      });
    }
  }

  // Delete student
  deleteStudent(id: string): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.dataService.deleteStudent(id).subscribe({
        next: (data: any) => {
          this.showMessage('✓ Student deleted successfully!', 'success');
          this.loadStudents();
        },
        error: (error: any) => {
          this.showMessage('✗ Error deleting student', 'error');
        }
      });
    }
  }

  // Validate form
  validateForm(): boolean {
    if (!this.studentForm.name || !this.studentForm.email || !this.studentForm.age) {
      this.showMessage('✗ Please fill all fields', 'error');
      return false;
    }
    if (this.studentForm.age <= 0 || this.studentForm.age > 150) {
      this.showMessage('✗ Please enter a valid age', 'error');
      return false;
    }
    return true;
  }

  // Reset form
  resetForm(): void {
    this.studentForm = { name: '', email: '', age: 0 };
    this.isEditing = false;
    this.editingId = '';
  }

  // Show message
  showMessage(text: string, type: 'success' | 'error'): void {
    this.message = text;
    this.messageType = type;
    setTimeout(() => { this.message = ''; }, 3000);
  }
}
