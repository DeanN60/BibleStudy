import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Historical } from './historical';

describe('Historical', () => {
  let component: Historical;
  let fixture: ComponentFixture<Historical>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Historical]
    })
      .compileComponents();

    fixture = TestBed.createComponent(Historical);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
