import {ComponentFixture, TestBed} from '@angular/core/testing';

import {RightSubMenu} from './right-sub-menu';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('RightSubMenu', () => {
  let component: RightSubMenu;
  let fixture: ComponentFixture<RightSubMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RightSubMenu],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RightSubMenu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
