import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminResenasPage } from './admin-resenas.page';

describe('AdminResenasPage', () => {
  let component: AdminResenasPage;
  let fixture: ComponentFixture<AdminResenasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminResenasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
