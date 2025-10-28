import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Netbanking } from './netbanking';

describe('Netbanking', () => {
  let component: Netbanking;
  let fixture: ComponentFixture<Netbanking>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Netbanking]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Netbanking);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
