import {ComponentFixture, TestBed} from '@angular/core/testing';

import {TempleDestructionSeventyAd} from './temple-destruction-seventy-ad';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('TempleDestructionSeventyAd', () => {
  let component: TempleDestructionSeventyAd;
  let fixture: ComponentFixture<TempleDestructionSeventyAd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TempleDestructionSeventyAd],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TempleDestructionSeventyAd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
