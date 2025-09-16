import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OneEvenementComponent } from './one-evenement.component';

describe('OneEvenementComponent', () => {
  let component: OneEvenementComponent;
  let fixture: ComponentFixture<OneEvenementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OneEvenementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OneEvenementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
