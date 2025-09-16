import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateInfosComponent } from './update-infos.component';

describe('UpdateInfosComponent', () => {
  let component: UpdateInfosComponent;
  let fixture: ComponentFixture<UpdateInfosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateInfosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateInfosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
