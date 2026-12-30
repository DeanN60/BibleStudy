import {ComponentFixture, TestBed} from '@angular/core/testing';

import {RaptureOfPaul} from './rapture-of-paul';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('RaptureOfPaul', () => {
  let component: RaptureOfPaul;
  let fixture: ComponentFixture<RaptureOfPaul>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RaptureOfPaul],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RaptureOfPaul);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
