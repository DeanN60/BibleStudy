import {ComponentFixture, TestBed} from '@angular/core/testing';
import {Assurance} from './assurance';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('Assurance', () => {
  let component: Assurance;
  let fixture: ComponentFixture<Assurance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Assurance],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Assurance);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
