import { ProductListService } from './productList.service';
import { HttpTestingController, HttpClientTestingModule } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ProductList } from '../models/productsList.model';
import { environment } from '../../environments/environment.prod';

const product:ProductList[] = [
	{
		"id": 1,
		"name": "",
        "price": 10000,
		"category": "category type 1",
		"available": true
	},
	{
		"id": 2,
		"name": "",
        "price": 10000,
		"category": "category type 2",
		"available": true
	},
	{
		"id": 3,
		"name": "",
        "price": 10000,
		"category": "category type 3",
		"available": true
	},
	{
		"id": 4,
		"name": "",
        "price": 10000,
		"category": "category type 4",
		"available": true
	}
  ] 


describe('ProductListService', () => {

    let service: ProductListService;
    let httpMock : HttpTestingController;

    beforeEach( () => {
        TestBed.configureTestingModule({
            imports: [
                HttpClientTestingModule
            ],
            providers: [
                ProductListService
            ],
            schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
        });
    });

    beforeEach( ()=> {
        service = TestBed.inject(ProductListService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach( () => {
        localStorage.clear();
        jest.resetAllMocks();
    });

    afterAll( () => {
        httpMock.verify();
    });

    it('should create', () => {
        expect(service).toBeTruthy();
    });

    it('getProductList return a list of product and does a get method', () => {
        service.getProductList().subscribe((resp: ProductList[]) => {
            expect(resp).toEqual(product);
        });

        const req = httpMock.expectOne(environment.API_REST_URL + `/product`);
        expect(req.request.method).toBe('GET');
        req.flush(product);
    });





});