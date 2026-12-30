import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DayOfTheLord} from './day-of-the-lord';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('DayOfTheLord', () => {
  let component: DayOfTheLord;
  let fixture: ComponentFixture<DayOfTheLord>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DayOfTheLord],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DayOfTheLord);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
