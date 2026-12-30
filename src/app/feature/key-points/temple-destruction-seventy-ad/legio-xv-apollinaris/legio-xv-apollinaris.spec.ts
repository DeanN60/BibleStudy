import {ComponentFixture, TestBed} from '@angular/core/testing';

import {LegioXvApollinaris} from './legio-xv-apollinaris';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('LegioXvApollinaris', () => {
  let component: LegioXvApollinaris;
  let fixture: ComponentFixture<LegioXvApollinaris>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LegioXvApollinaris],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LegioXvApollinaris);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
