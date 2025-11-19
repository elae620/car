import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateMarque } from './update-marque';

describe('UpdateMarque', () => {
  let component: UpdateMarque;
  let fixture: ComponentFixture<UpdateMarque>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateMarque]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateMarque);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
