import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddMarque } from './add-marque';

describe('AddMarque', () => {
  let component: AddMarque;
  let fixture: ComponentFixture<AddMarque>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddMarque]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddMarque);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
