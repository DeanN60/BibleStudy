import {ComponentFixture, TestBed} from '@angular/core/testing';

import {LegioXxiiDeiotariana} from './legio-xxii-deiotariana';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('LegioXxiiDeiotariana', () => {
  let component: LegioXxiiDeiotariana;
  let fixture: ComponentFixture<LegioXxiiDeiotariana>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LegioXxiiDeiotariana],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LegioXxiiDeiotariana);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
