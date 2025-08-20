import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  expenses: any[] = [];
  token = localStorage.getItem('token');

  // Form fields
  title: string = '';
  amount: number | null = null;
  category: string = '';
  editingId: string | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.getExpenses();
  }

  // READ
  getExpenses() {
    this.http.get<any[]>('http://localhost:5000/api/expenses', {
      headers: { Authorization: `Bearer ${this.token}` }
    }).subscribe(res => this.expenses = res);
  }

  // CREATE
  addExpense() {
    if (!this.title || this.amount === null || !this.category) return;

    this.http.post('http://localhost:5000/api/expenses', 
      { title: this.title, amount: this.amount, category: this.category },
      { headers: { Authorization: `Bearer ${this.token}` } }
    ).subscribe(() => {
      this.resetForm();
      this.getExpenses();
    });
  }

  // UPDATE
  editExpense(expense: any) {
    this.title = expense.title;
    this.amount = expense.amount;
    this.category = expense.category;
    this.editingId = expense._id;
  }

  updateExpense() {
    if (!this.editingId || !this.title || this.amount === null || !this.category) return;

    this.http.put(`http://localhost:5000/api/expenses/${this.editingId}`,
      { title: this.title, amount: this.amount, category: this.category },
      { headers: { Authorization: `Bearer ${this.token}` } }
    ).subscribe(() => {
      this.resetForm();
      this.getExpenses();
    });
  }

  // DELETE
  deleteExpense(id: string) {
    this.http.delete(`http://localhost:5000/api/expenses/${id}`, {
      headers: { Authorization: `Bearer ${this.token}` }
    }).subscribe(() => this.getExpenses());
  }

  resetForm() {
    this.title = '';
    this.amount = null;
    this.category = '';
    this.editingId = null;
  }
}
