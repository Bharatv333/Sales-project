import { Component, OnInit } from '@angular/core';
import { SalesPerson } from './sales-person';

@Component({
  selector: 'app-sales-person-list',
  standalone: false,
  templateUrl: './sales-person-list.html',
  styleUrl: './sales-person-list.css',
})
export class SalesPersonList implements OnInit{

  SalesPersonsList: SalesPerson[] = [
    new SalesPerson("Shiva","Kumar","Shiva.kumar@gmail.com",10000),
    new SalesPerson("Ravi","Kumar","ravi.kumar@gmail.com",500000),
    new SalesPerson("Jaspreet","Sharma","jaspreet.sharma@gmail.com",4000),
    new SalesPerson("Virat","Kohli","vk.official@gmail.com",9999999)
  ];

  ngOnInit() {
      
  }

}
