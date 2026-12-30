import {ComponentFixture, TestBed} from '@angular/core/testing';
import {MasoreticText} from './masoretic-text';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('MasoreticText', () => {
  let component: MasoreticText;
  let fixture: ComponentFixture<MasoreticText>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MasoreticText],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(MasoreticText);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
