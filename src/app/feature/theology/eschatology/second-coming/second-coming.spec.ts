import {ComponentFixture, TestBed} from '@angular/core/testing';

import {SecondComing} from './second-coming';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('SecondComing', () => {
  let component: SecondComing;
  let fixture: ComponentFixture<SecondComing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecondComing],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SecondComing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
