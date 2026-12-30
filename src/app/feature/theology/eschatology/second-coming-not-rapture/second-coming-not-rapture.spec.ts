import {ComponentFixture, TestBed} from '@angular/core/testing';

import {SecondComingNotRapture} from './second-coming-not-rapture';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('SecondComingNotRapture', () => {
  let component: SecondComingNotRapture;
  let fixture: ComponentFixture<SecondComingNotRapture>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecondComingNotRapture],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SecondComingNotRapture);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
