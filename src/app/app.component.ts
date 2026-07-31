import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  searchText = "";
  selectedStatus = "All";

  students = [
    { id: 1, name: 'Srinath', status: 'Present' },
    { id: 2, name: 'Rahul', status: 'Absent' },
    { id: 3, name: 'Priya', status: 'Late' },
    { id: 4, name: 'Arun', status: 'Present' },
    { id: 5, name: 'Divya', status: 'Absent' },
    { id: 6, name: 'Karthik', status: 'Present' }
  ];

  getFilteredStudents() {
    return this.students.filter(student => {

      const search =
        student.name.toLowerCase().includes(this.searchText.toLowerCase());

      const status =
        this.selectedStatus === 'All' ||
        student.status === this.selectedStatus;

      return search && status;
    });
  }

  getPresentCount() {
    return this.students.filter(s => s.status === 'Present').length;
  }

  getAbsentCount() {
    return this.students.filter(s => s.status === 'Absent').length;
  }

  getLateCount() {
    return this.students.filter(s => s.status === 'Late').length;
  }

  getPresentPercentage() {
    return (this.getPresentCount() / this.students.length) * 100;
  }
}
