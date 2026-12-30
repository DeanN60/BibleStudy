import {ComponentFixture, TestBed} from '@angular/core/testing';

import {LegioIiiGallica} from './legio-iii-gallica';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('LegioIiiGallica', () => {
  let component: LegioIiiGallica;
  let fixture: ComponentFixture<LegioIiiGallica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LegioIiiGallica],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LegioIiiGallica);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
