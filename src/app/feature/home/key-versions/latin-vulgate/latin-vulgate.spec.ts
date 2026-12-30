import {ComponentFixture, TestBed} from '@angular/core/testing';
import {LatinVulgate} from './latin-vulgate';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('LatinVulgate', () => {
  let component: LatinVulgate;
  let fixture: ComponentFixture<LatinVulgate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LatinVulgate],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LatinVulgate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
