import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LatinVulgate } from './latin-vulgate';

describe('LatinVulgate', () => {
  let component: LatinVulgate;
  let fixture: ComponentFixture<LatinVulgate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LatinVulgate]
    })
      .compileComponents();

    fixture = TestBed.createComponent(LatinVulgate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
