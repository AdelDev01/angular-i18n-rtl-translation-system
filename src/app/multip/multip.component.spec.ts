import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MultipComponent } from './multip.component';

describe('multipComponent', () => {
  let component: MultipComponent;
  let fixture: ComponentFixture<MultipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MultipComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MultipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
