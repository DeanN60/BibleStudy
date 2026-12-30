import {ComponentFixture, TestBed} from '@angular/core/testing';
import {Covenant} from './covenant';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('Covenant', () => {
  let component: Covenant;
  let fixture: ComponentFixture<Covenant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Covenant],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Covenant);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
