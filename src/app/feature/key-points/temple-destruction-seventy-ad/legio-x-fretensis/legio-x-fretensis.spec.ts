import {ComponentFixture, TestBed} from '@angular/core/testing';

import {LegioXFretensis} from './legio-x-fretensis';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('LegioXFretensis', () => {
  let component: LegioXFretensis;
  let fixture: ComponentFixture<LegioXFretensis>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LegioXFretensis],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LegioXFretensis);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
