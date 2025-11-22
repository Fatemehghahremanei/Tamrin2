import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Userepage } from './userepage';

describe('Userepage', () => {
  let component: Userepage;
  let fixture: ComponentFixture<Userepage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Userepage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Userepage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
