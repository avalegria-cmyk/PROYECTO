import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PropertyCategoriesComponent } from './property-categories.component';

describe('PropertyCategoriesComponent', () => {
  let component: PropertyCategoriesComponent;
  let fixture: ComponentFixture<PropertyCategoriesComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [PropertyCategoriesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PropertyCategoriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
