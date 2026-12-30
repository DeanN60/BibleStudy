import {ComponentFixture, TestBed} from '@angular/core/testing';
import {Historical} from './historical';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('Historical', () => {
  let component: Historical;
  let fixture: ComponentFixture<Historical>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Historical],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Historical);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
