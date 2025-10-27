import { HomeComponent } from './home.component';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ProductListService } from '../services/productList.service';
import { ProductList } from '../models/productsList.model';
import { of } from 'rxjs';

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

const ProductListServiceMock = {
    getTask: () => of(product)
};




describe('Home component', () => {
    let component: HomeComponent;
    let fixture: ComponentFixture<HomeComponent>;

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [
                HttpClientTestingModule
            ],
            declarations: [
                HomeComponent,
            ],
            providers: [
                // ProductListService
                {
                    provide: ProductListService,
                    useValue: ProductListServiceMock
                }
            ],
            schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
        }).compileComponents();
    });

    beforeEach(() => {
        fixture = TestBed.createComponent(HomeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

});