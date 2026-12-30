import {ComponentFixture, TestBed} from '@angular/core/testing';
import {Septuagint} from './septuagint';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('Septuagint', () => {
  let component: Septuagint;
  let fixture: ComponentFixture<Septuagint>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Septuagint],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Septuagint);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
