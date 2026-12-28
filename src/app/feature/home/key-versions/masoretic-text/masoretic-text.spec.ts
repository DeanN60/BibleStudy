import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MasoreticText } from './masoretic-text';

describe('MasoreticText', () => {
  let component: MasoreticText;
  let fixture: ComponentFixture<MasoreticText>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MasoreticText]
    })
      .compileComponents();

    fixture = TestBed.createComponent(MasoreticText);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
