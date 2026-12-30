import {ComponentFixture, TestBed} from '@angular/core/testing';

import {RaptureOfEnoch} from './rapture-of-enoch';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('RaptureOfEnoch', () => {
  let component: RaptureOfEnoch;
  let fixture: ComponentFixture<RaptureOfEnoch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RaptureOfEnoch],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RaptureOfEnoch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
