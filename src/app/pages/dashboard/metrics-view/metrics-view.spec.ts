import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MetricsView } from './metrics-view';

describe('MetricsView', () => {
  let component: MetricsView;
  let fixture: ComponentFixture<MetricsView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MetricsView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MetricsView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
