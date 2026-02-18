import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MealService, Meal } from '../meal.service';

@Component({
  selector: 'app-meal-list',
  templateUrl: './meal-list.component.html'
})
export class MealListComponent {

  searchType: string = 'name';
  searchTerm: string = '';
  meals: Meal[] = [];

  loading = false;
  errorMessage = '';
  noData = false;

  constructor(
    private mealService: MealService,
    private router: Router
  ) {}

  search() {
    if (!this.searchTerm) return;

    this.loading = true;
    this.errorMessage = '';
    this.noData = false;

    this.mealService.searchMeals(this.searchType, this.searchTerm)
      .subscribe({
        next: (response) => {
          this.loading = false;

          if (!response || !response.meals) {
            this.noData = true;
            this.meals = [];
          } else {
            this.meals = response.meals;
            this.mealService.setMeals(this.meals);
          }
        },
        error: (err) => {
          this.loading = false;
          this.errorMessage = err.message;
        }
      });
  }

  goToDetail(id: string) {
    this.router.navigate(['/meal', id]);
  }
}
