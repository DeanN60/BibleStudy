import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Systematic } from './systematic';

describe('Systematic', () => {
  let component: Systematic;
  let fixture: ComponentFixture<Systematic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Systematic]
    })
      .compileComponents();

    fixture = TestBed.createComponent(Systematic);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
