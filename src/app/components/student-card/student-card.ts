import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Student } from '../../models/student';
import { PassStatusPipe } from '../../pipes/pass-status-pipe';

@Component({
  selector: 'app-student-card',
  standalone: true,
  imports: [CommonModule, PassStatusPipe],
  templateUrl: './student-card.html',
  styleUrl: './student-card.css'
})
export class StudentCardComponent {

  @Input() student!: Student;

  @Output() deleteStudent = new EventEmitter<number>();

  toggleDetails() {
    this.student.showDetails = !this.student.showDetails;
  }

  delete() {
    this.deleteStudent.emit(this.student.id);
  }

}