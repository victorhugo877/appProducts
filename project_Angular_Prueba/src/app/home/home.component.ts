import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ProductListService } from '../services/productList.service';
import { AppFacade } from '../+state/app.facade';
import { ProductList, ProductListOptions } from '../models/productsList.model';
import {UntypedFormBuilder, FormGroup} from '@angular/forms';
import { nonEmptyArray, nonEmptyString } from 'check-types';
import { debounceTime, take } from 'rxjs/operators';
import { boolean } from 'check-types';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  public listProduct: ProductList[] = [];
  public listProductOpcion :ProductListOptions[] = [
    {id: 1, name: 'Todos'},
    {id: 2, name: 'Type One'},
    {id: 3, name: 'Type Two'},
  ]
  public optionSelected:string = '';
  public maxIdArray:number = 0;
  public isDataProducts:boolean = false;
  public aceptDeleted:boolean = false;
  public idDeleted:number = 0;
  public idSelectType:number = 0;
  subscriptionProducts: Subscription | null = null;
  public searchCategory: string = '';
  public filteredProducts: ProductList[] = [];
  public countFiltered: number = 0;

  constructor(
    public readonly productListService: ProductListService,
    private readonly changeDetectorRef: ChangeDetectorRef,
    private formTodoList: UntypedFormBuilder,
    readonly appFacade:AppFacade,
  ) { }
  public nameProducts = this.formTodoList.group({
    nameProd: '',
    priceProd: ''
  });
  ngOnInit(): void {

    this.getTask();
    this.appFacade.alertViewAcc$.subscribe((data: boolean): void => {
      if (boolean(data)) {
        this.aceptDeleted = data;
        if(this.aceptDeleted){
          this.confirmDeletedTask();
        }
      }
    });
    this.changeDetectorRef.detectChanges();
  }
  addNewProduct():void {
    if(nonEmptyArray(this.listProduct) || this.idSelectType > 0) {
      let nameProd = this.nameProducts.value.nameProd;
      let priceProd = this.nameProducts.value.priceProd ?? 0;
      if(nameProd.length > 19){
        nameProd = nameProd.slice(0, 19) + '...';
      }
      if(nonEmptyString(nameProd)){
        let newObjectArray:ProductList = {
          id:0,
          name: '',
          price: 0,
          category: '',
          available: false
        };
        this.nameProducts.controls.nameProd.setValue('');
        this.maxIdArray = this.listProduct.length > 0 ? this.listProduct[this.listProduct.length - 1].id : this.listProduct.length;
        newObjectArray = {
          id: this.maxIdArray + 1,
          name: nameProd,
          price: priceProd,
          category: `category ${this.maxIdArray + 1}`,
          available: true
        }
        this.listProduct = [
          ...this.listProduct,
          newObjectArray
        ];
        this.filteredProducts = [...this.listProduct];
        this.isDataProducts = true;
        this.appFacade.setAlertViewSuccess(true);
      } else {
        this.appFacade.setAlertViewError(true);
      }
    } else {
      this.appFacade.setAlertViewError(true);
    }
    
    
    this.changeDetectorRef.detectChanges();
  }

  getTask(): void {
  this.appFacade.fetchGetProduct();
  this.subscriptionProducts = this.appFacade.products$
    .pipe(take(2), debounceTime(1))
    .subscribe((response) => {
      if (Object.keys(response).length !== 0) {
        this.listProduct = response as any;
        this.filteredProducts = [...this.listProduct];
        this.countFiltered = this.filteredProducts.length;
        this.isDataProducts = true;
      }
    });
  this.changeDetectorRef.detectChanges();
}

filterByCategory(): void {
  const search = this.searchCategory.trim().toLowerCase();
  
  if (search.length === 0) {
    this.filteredProducts = [...this.listProduct];
  } else {
    this.filteredProducts = this.listProduct.filter(p =>
      p.available &&
      p.category.toLowerCase().includes(search)
    );
  }

  this.countFiltered = this.filteredProducts.length;
  this.changeDetectorRef.detectChanges();
}

changeOptions(value):void {
    this.idSelectType = value;
    if(value === 2) {
      this.getTask();
    } else {
      this.listProduct = [];
      this.isDataProducts = false;
    }
    this.optionSelected = this.listProductOpcion[value].name;
    this.changeDetectorRef.detectChanges();
 }

 deletedTask(id):void {
   this.idDeleted = id
  this.appFacade.setAlertViewConf(true);
 }

 confirmDeletedTask():void {
  this.listProduct = this.listProduct.filter((item) => item.id !== this.idDeleted);
  this.filteredProducts = [...this.listProduct];
  this.appFacade.setAlertViewAcc(false);
  this.appFacade.setAlertViewConfDel(true);
  this.changeDetectorRef.detectChanges();
 }

 trackById(index: number, listProduct: any): number {
  return listProduct.index;
}

ngOnDestroy(){
  this.subscriptionProducts.unsubscribe();

}

}
