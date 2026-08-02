import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, FormGroup, Validators } from '@angular/forms';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentFormComponent {

  @Output() addStudent = new EventEmitter<Student>();

  studentForm: FormGroup;

  constructor(private fb: FormBuilder) {

    this.studentForm = this.fb.group({
      name: ['', Validators.required],
      age: [18, [Validators.required, Validators.min(18)]],
      grade: [0, [Validators.required, Validators.min(0), Validators.max(100)]]
    });

  }

  submit() {

    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const value = this.studentForm.value;

    const student: Student = {
      id: Date.now(),
      name: value.name!,
      age: Number(value.age),
      grade: Number(value.grade),
      status: Number(value.grade) >= 50 ? 'Passed' : 'Failed',
      showDetails: false
    };

    this.addStudent.emit(student);

    this.studentForm.reset({
      name: '',
      age: 18,
      grade: 0
    });
  }

}