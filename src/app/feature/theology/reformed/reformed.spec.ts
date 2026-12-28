import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Reformed } from './reformed';

describe('Reformed', () => {
  let component: Reformed;
  let fixture: ComponentFixture<Reformed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reformed]
    })
      .compileComponents();

    fixture = TestBed.createComponent(Reformed);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
