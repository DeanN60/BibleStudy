import {ComponentFixture, TestBed} from '@angular/core/testing';

import {NeverGiveUp} from './never-give-up';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('NeverGiveUp', () => {
  let component: NeverGiveUp;
  let fixture: ComponentFixture<NeverGiveUp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NeverGiveUp],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(NeverGiveUp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
