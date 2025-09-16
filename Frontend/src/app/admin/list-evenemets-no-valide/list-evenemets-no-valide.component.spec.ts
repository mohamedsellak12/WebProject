import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListEvenemetsNoValideComponent } from './list-evenemets-no-valide.component';

describe('ListEvenemetsNoValideComponent', () => {
  let component: ListEvenemetsNoValideComponent;
  let fixture: ComponentFixture<ListEvenemetsNoValideComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListEvenemetsNoValideComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListEvenemetsNoValideComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
