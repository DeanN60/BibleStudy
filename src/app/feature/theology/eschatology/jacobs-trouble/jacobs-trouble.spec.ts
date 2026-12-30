import {ComponentFixture, TestBed} from '@angular/core/testing';

import {JacobsTrouble} from './jacobs-trouble';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('JacobsTrouble', () => {
  let component: JacobsTrouble;
  let fixture: ComponentFixture<JacobsTrouble>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JacobsTrouble],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(JacobsTrouble);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
