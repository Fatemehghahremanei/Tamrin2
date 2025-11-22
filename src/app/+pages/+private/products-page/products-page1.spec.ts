import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductsPage1 } from './products-page1';

describe('ProductsPage1', () => {
  let component: ProductsPage1;
  let fixture: ComponentFixture<ProductsPage1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsPage1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductsPage1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
