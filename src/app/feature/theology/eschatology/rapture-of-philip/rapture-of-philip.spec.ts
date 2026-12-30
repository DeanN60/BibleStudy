import {ComponentFixture, TestBed} from '@angular/core/testing';

import {RaptureOfPhilip} from './rapture-of-philip';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('RaptureOfPhilip', () => {
  let component: RaptureOfPhilip;
  let fixture: ComponentFixture<RaptureOfPhilip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RaptureOfPhilip],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RaptureOfPhilip);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
