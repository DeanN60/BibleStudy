import {ComponentFixture, TestBed} from '@angular/core/testing';
import {Systematic} from './systematic';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('Systematic', () => {
  let component: Systematic;
  let fixture: ComponentFixture<Systematic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Systematic],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Systematic);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
