import {ComponentFixture, TestBed} from '@angular/core/testing';
import {Reformed} from './reformed';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('Reformed', () => {
  let component: Reformed;
  let fixture: ComponentFixture<Reformed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reformed],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Reformed);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
