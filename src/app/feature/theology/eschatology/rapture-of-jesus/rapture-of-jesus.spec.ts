import {ComponentFixture, TestBed} from '@angular/core/testing';

import {RaptureOfJesus} from './rapture-of-jesus';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('RaptureOfJesus', () => {
  let component: RaptureOfJesus;
  let fixture: ComponentFixture<RaptureOfJesus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RaptureOfJesus],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RaptureOfJesus);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
