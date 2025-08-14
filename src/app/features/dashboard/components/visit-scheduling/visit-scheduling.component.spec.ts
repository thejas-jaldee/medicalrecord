import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisitSchedulingComponent } from './visit-scheduling.component';

describe('VisitSchedulingComponent', () => {
  let component: VisitSchedulingComponent;
  let fixture: ComponentFixture<VisitSchedulingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VisitSchedulingComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VisitSchedulingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
