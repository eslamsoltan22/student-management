import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Student } from '../../models/student';
import { StudentCardComponent } from '../student-card/student-card';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, StudentCardComponent],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentListComponent {

  @Input() students: Student[] = [];

  deleteStudent(id: number) {
    this.students = this.students.filter(student => student.id !== id);
  }

}