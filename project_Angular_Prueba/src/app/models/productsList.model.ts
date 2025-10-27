export interface ProductList {
  id?: number;
  name: string;
	price: number,
	category: string,
	available: boolean
}
export interface ProductListOptions {
  id? : number;
  name: string;
}