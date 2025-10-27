import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductList } from '../models/productsList.model';
import { environment } from '../../environments/environment.prod';

import swal from 'sweetalert2';


@Injectable()
export class ProductListService {

  constructor(
    private readonly _httpClient: HttpClient
  ) { }

  public getProductList(): Observable<ProductList[]> {
    const url: string = environment.API_REST_URL + `/product`;
    return this._httpClient.get<ProductList[]>(url);
  }
}
