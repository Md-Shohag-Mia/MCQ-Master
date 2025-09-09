import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, NgFor } from '@angular/common';

@Component({
  selector: 'app-routine',
  standalone: true,
  imports: [FormsModule, CommonModule, NgFor],
  templateUrl: './routine.html',
  styleUrls: ['./routine.css']
})
export class Routine {

  showRoutine: boolean = false; // To toggle table visibility

  // Default routine data
  examTopics = [
    { date: 'Sep 02, 2025', subject: 'বাংলাদেশ বিষয়াবলি' },
    { date: 'Sep 03, 2025', subject: 'গণিত বিষয়াবলি' },
    { date: 'Sep 04, 2025',  subject: 'ইংরেজি বিষয়াবলি' }
  ];

  constructor() {
    // Load from localStorage if available
    const storedTopics = localStorage.getItem('examTopics');
    if (storedTopics) {
      this.examTopics = JSON.parse(storedTopics);
    } else {
      // Save default topics to localStorage
      localStorage.setItem('examTopics', JSON.stringify(this.examTopics));
    }
  }

  // Toggle routine visibility
  toggleRoutine() {
    this.showRoutine = !this.showRoutine;
  }

  // Save changes (if you implement editing later)
  saveRoutine() {
    localStorage.setItem('examTopics', JSON.stringify(this.examTopics));
    alert('Routine saved!');
  }
  getStatus(examDate: string): string{
    const today = new Date();
    const exam = new Date(examDate);
    const todayDateOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const examDateOnly = new Date(exam.getFullYear(), exam.getMonth(), exam.getDate());

    if (examDateOnly.getTime() === todayDateOnly.getTime()) {
      return 'RUNNING';
    } else if (examDateOnly.getTime() < todayDateOnly.getTime()) {
      return 'COMPLETED';
    } else {
      return 'UPCOMING';
    }
  }
}

