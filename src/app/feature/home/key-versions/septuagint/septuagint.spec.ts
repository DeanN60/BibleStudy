import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Septuagint } from './septuagint';

describe('Septuagint', () => {
  let component: Septuagint;
  let fixture: ComponentFixture<Septuagint>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Septuagint]
    })
      .compileComponents();

    fixture = TestBed.createComponent(Septuagint);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
