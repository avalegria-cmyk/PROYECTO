import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IrCasaPage } from './ir-casa.page';

describe('IrCasaPage', () => {
  let component: IrCasaPage;
  let fixture: ComponentFixture<IrCasaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(IrCasaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
