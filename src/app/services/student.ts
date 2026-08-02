import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students: Student[] = [
    {
      id: 1,
      name: 'Ahmed',
      age: 20,
      grade: 95,
      status: 'Passed',
      showDetails: false
    },
    {
      id: 2,
      name: 'Sara',
      age: 21,
      grade: 40,
      status: 'Failed',
      showDetails: false
    }
  ];

  getStudents(): Student[] {
    return this.students;
  }

  addStudent(student: Student): void {
    this.students.push(student);
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter(s => s.id !== id);
  }
}