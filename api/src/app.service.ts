import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Welcome to Global Market Hub API';
  }

  getProducts() {
    return [
      { id: 1, name: 'Wireless Headphones', price: 199.99, rating: 4.5 },
      { id: 2, name: 'Smart Watch', price: 299.99, rating: 4.8 },
      { id: 3, name: '4K Camera', price: 499.99, rating: 4.6 },
      { id: 4, name: 'SSD 1TB', price: 149.99, rating: 4.9 },
    ];
  }
}
