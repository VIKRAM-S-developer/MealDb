import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface Meal {
  idMeal: string;
  strMeal: string;
  strInstructions: string;
  strMealThumb: string;
}

export interface MealResponse {
  meals: Meal[];
}

@Injectable({
  providedIn: 'root'
})
export class MealService {

  private apiUrl = 'http://localhost:5273/api/meal';
  private cachedMeals: Meal[] = [];

  constructor(private http: HttpClient) { }

  // 🔎 Dynamic Search Method
  searchMeals(type: string, value: string): Observable<MealResponse> {

    let params = new HttpParams().set(type, value);

    return this.http.get<MealResponse>(`${this.apiUrl}/search`, { params })
      .pipe(
        catchError(error => {
          console.error('API Error:', error);
          return throwError(() => new Error('Something went wrong while fetching meals!'));
        })
      );
  }

  // ✅ Cache meals (for detail page navigation)
  setMeals(meals: Meal[]) {
    this.cachedMeals = meals;
  }

  // ✅ Get meal by ID from cache
  getMealById(id: string): Meal | undefined {
    return this.cachedMeals.find(m => m.idMeal === id);
  }
}
