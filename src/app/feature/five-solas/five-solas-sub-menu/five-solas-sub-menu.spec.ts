import {ComponentFixture, TestBed} from '@angular/core/testing';

import {FiveSolasSubMenu} from './five-solas-sub-menu';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('FiveSolasSubMenu', () => {
  let component: FiveSolasSubMenu;
  let fixture: ComponentFixture<FiveSolasSubMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiveSolasSubMenu],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(FiveSolasSubMenu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
