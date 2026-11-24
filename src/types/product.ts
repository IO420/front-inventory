export interface Product {
  id_product: number;
  name: string;
  location: string;
  quantity: number;
  brand: string;
  price: number;
  sale: string;
  image: string;
}

export interface ProductType {
  id_product_type: number;
  name: string;
}
