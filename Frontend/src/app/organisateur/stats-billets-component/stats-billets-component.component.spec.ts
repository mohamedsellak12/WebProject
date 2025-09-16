import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatsBilletsComponentComponent } from './stats-billets-component.component';

describe('StatsBilletsComponentComponent', () => {
  let component: StatsBilletsComponentComponent;
  let fixture: ComponentFixture<StatsBilletsComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatsBilletsComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StatsBilletsComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
