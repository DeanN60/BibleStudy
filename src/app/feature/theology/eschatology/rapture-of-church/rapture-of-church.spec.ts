import {ComponentFixture, TestBed} from '@angular/core/testing';

import {RaptureOfChurch} from './rapture-of-church';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('RaptureOfChurch', () => {
  let component: RaptureOfChurch;
  let fixture: ComponentFixture<RaptureOfChurch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RaptureOfChurch],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RaptureOfChurch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
