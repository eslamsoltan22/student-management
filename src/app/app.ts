import { Component } from '@angular/core';
import { Student } from './models/student';

import { StudentFormComponent } from './components/student-form/student-form';
import { StudentListComponent } from './components/student-list/student-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    StudentFormComponent,
    StudentListComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  students: Student[] = [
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

  addStudent(student: Student) {
    this.students.push(student);
  }

}