import {ComponentFixture, TestBed} from '@angular/core/testing';

import {KeyPoints} from './key-points';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('KeyPoints', () => {
  let component: KeyPoints;
  let fixture: ComponentFixture<KeyPoints>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KeyPoints],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(KeyPoints);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
