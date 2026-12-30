import {ComponentFixture, TestBed} from '@angular/core/testing';

import {RaptureNotSecondComing} from './rapture-not-second-coming';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('RaptureNotSecondComing', () => {
  let component: RaptureNotSecondComing;
  let fixture: ComponentFixture<RaptureNotSecondComing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RaptureNotSecondComing],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RaptureNotSecondComing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
