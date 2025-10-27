import { inject, Injectable} from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, finalize, map, switchMap} from 'rxjs/operators';
import { ProductListService } from '../services/productList.service';
import { of } from 'rxjs';
import { getProducts, setProduct } from './app.actions';

@Injectable({
    providedIn: 'root',
})
export class AppEffect{
    private readonly actions$ = inject(Actions)
    private readonly productListService = inject(ProductListService);

    fetchGetProducts = createEffect(() =>
    this.actions$.pipe(
      ofType(getProducts),
      switchMap(() =>
        this.productListService.getProductList().pipe(
          map((response) => {
            return setProduct({
              response,
            })}
          ),
          catchError((error) => {
            console.error(error);
            return of({ type: '[Products] Load Failed', error });
          }),
          finalize(() => console.log('Success'))
        )
      )
    )
  );
}

