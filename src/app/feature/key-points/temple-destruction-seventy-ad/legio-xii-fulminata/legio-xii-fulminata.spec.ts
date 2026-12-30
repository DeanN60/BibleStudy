import {ComponentFixture, TestBed} from '@angular/core/testing';

import {LegioXiiFulminata} from './legio-xii-fulminata';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('LegioXiiFulminata', () => {
  let component: LegioXiiFulminata;
  let fixture: ComponentFixture<LegioXiiFulminata>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LegioXiiFulminata],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LegioXiiFulminata);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
