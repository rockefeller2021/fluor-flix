import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopularView } from './popular-view';

describe('PopularView', () => {
  let component: PopularView;
  let fixture: ComponentFixture<PopularView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopularView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PopularView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
