import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-expenses',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './expenses.component.html'
})
export class ExpensesComponent implements OnInit {
  expenses: any[] = [];
  token = localStorage.getItem('token');
  user = JSON.parse(localStorage.getItem('user') || '{}');

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.getExpenses();
  }

  getExpenses() {
    this.http.get<any[]>('http://localhost:5000/api/expenses', {
      headers: { Authorization: `Bearer ${this.token}` }
    }).subscribe(res => this.expenses = res);
  }
}