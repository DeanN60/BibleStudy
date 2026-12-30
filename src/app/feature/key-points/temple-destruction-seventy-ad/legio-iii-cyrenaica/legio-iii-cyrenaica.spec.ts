import {ComponentFixture, TestBed} from '@angular/core/testing';

import {LegioIiiCyrenaica} from './legio-iii-cyrenaica';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('LegioIiiCyrenaica', () => {
  let component: LegioIiiCyrenaica;
  let fixture: ComponentFixture<LegioIiiCyrenaica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LegioIiiCyrenaica],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LegioIiiCyrenaica);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
