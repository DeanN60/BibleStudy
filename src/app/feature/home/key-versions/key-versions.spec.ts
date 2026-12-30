import {ComponentFixture, TestBed} from '@angular/core/testing';

import {KeyVersions} from './key-versions';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('KeyVersions', () => {
  let component: KeyVersions;
  let fixture: ComponentFixture<KeyVersions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KeyVersions],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(KeyVersions);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
