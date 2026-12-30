import {ComponentFixture, TestBed} from '@angular/core/testing';

import {RaptureOfTwoWitnesses} from './rapture-of-two-witnesses';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('RaptureOfTwoWitnesses', () => {
  let component: RaptureOfTwoWitnesses;
  let fixture: ComponentFixture<RaptureOfTwoWitnesses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RaptureOfTwoWitnesses],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RaptureOfTwoWitnesses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
