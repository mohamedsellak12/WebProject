import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RserverEvenementComponent } from './rserver-evenement.component';

describe('RserverEvenementComponent', () => {
  let component: RserverEvenementComponent;
  let fixture: ComponentFixture<RserverEvenementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RserverEvenementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RserverEvenementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
