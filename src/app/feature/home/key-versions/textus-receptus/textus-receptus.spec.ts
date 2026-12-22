import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextusReceptus } from './textus-receptus';

describe('TextusReceptus', () => {
  let component: TextusReceptus;
  let fixture: ComponentFixture<TextusReceptus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextusReceptus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TextusReceptus);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
