import {ComponentFixture, TestBed} from '@angular/core/testing';

import {LegioVMacedonica} from './legio-v-macedonica';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('LegioVMacedonica', () => {
  let component: LegioVMacedonica;
  let fixture: ComponentFixture<LegioVMacedonica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LegioVMacedonica],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LegioVMacedonica);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
