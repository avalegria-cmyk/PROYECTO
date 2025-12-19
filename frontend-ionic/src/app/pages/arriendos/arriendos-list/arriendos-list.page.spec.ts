import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArriendosListPage } from './arriendos-list.page';

describe('ArriendosListPage', () => {
  let component: ArriendosListPage;
  let fixture: ComponentFixture<ArriendosListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ArriendosListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
