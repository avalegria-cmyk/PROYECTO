import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminArriendosPage } from './admin-arriendos.page';

describe('AdminArriendosPage', () => {
  let component: AdminArriendosPage;
  let fixture: ComponentFixture<AdminArriendosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminArriendosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
