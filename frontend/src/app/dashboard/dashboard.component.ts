import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Student } from '../crud/crud.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnChanges {
  
  // Receive student data from parent
  @Input() students: Student[] = [];
  
  // Analytics data
  totalStudents: number = 0;
  averageAge: number = 0;
  youngestStudent: Student | null = null;
  oldestStudent: Student | null = null;
  ageGroups: { label: string, count: number }[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    // Recalculate when students data changes
    if (changes['students']) {
      this.calculateAnalytics();
    }
  }

  // Calculate all analytics
  calculateAnalytics(): void {
    if (this.students.length === 0) {
      this.totalStudents = 0;
      this.averageAge = 0;
      this.youngestStudent = null;
      this.oldestStudent = null;
      this.ageGroups = [];
      return;
    }

    // Total count
    this.totalStudents = this.students.length;

    // Average age
    const totalAge = this.students.reduce((sum, s) => sum + s.age, 0);
    this.averageAge = Math.round((totalAge / this.students.length) * 100) / 100;

    // Youngest and oldest
    this.youngestStudent = this.students.reduce((min, s) => 
      s.age < min.age ? s : min
    );
    this.oldestStudent = this.students.reduce((max, s) => 
      s.age > max.age ? s : max
    );

    // Calculate age groups
    this.calculateAgeGroups();
  }

  // Group students by age ranges
  calculateAgeGroups(): void {
    const groups = [
      { label: '15-18', min: 15, max: 18, count: 0 },
      { label: '19-22', min: 19, max: 22, count: 0 },
      { label: '23-26', min: 23, max: 26, count: 0 },
      { label: '27+', min: 27, max: 100, count: 0 }
    ];

    // Count students in each group
    this.students.forEach(student => {
      groups.forEach(group => {
        if (student.age >= group.min && student.age <= group.max) {
          group.count++;
        }
      });
    });

    // Only show groups with data
    this.ageGroups = groups.filter(g => g.count > 0).map(g => ({
      label: g.label,
      count: g.count
    }));
  }

  // Get percentage for progress bars
  getPercentage(count: number): number {
    return this.totalStudents > 0 ? (count / this.totalStudents) * 100 : 0;
  }
}
