import {ComponentFixture, TestBed} from '@angular/core/testing';

import {KeyPointsSubMenu} from './key-points-sub-menu';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('KeyPointsSubMenu', () => {
  let component: KeyPointsSubMenu;
  let fixture: ComponentFixture<KeyPointsSubMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KeyPointsSubMenu],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(KeyPointsSubMenu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
