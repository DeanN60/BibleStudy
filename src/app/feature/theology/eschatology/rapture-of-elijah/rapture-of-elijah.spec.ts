import {ComponentFixture, TestBed} from '@angular/core/testing';

import {RaptureOfElijah} from './rapture-of-elijah';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('RaptureOfElijah', () => {
  let component: RaptureOfElijah;
  let fixture: ComponentFixture<RaptureOfElijah>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RaptureOfElijah],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RaptureOfElijah);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
