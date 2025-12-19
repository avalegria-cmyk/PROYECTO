import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArriendosDetallePage } from './arriendos-detalle.page';

describe('ArriendosDetallePage', () => {
  let component: ArriendosDetallePage;
  let fixture: ComponentFixture<ArriendosDetallePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ArriendosDetallePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
