import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TawasslRestComponent } from './tawassl-rest.component';

describe('TawasslRestComponent', () => {
  let component: TawasslRestComponent;
  let fixture: ComponentFixture<TawasslRestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TawasslRestComponent]
    });
    fixture = TestBed.createComponent(TawasslRestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
