import {ComponentFixture, TestBed} from '@angular/core/testing';

import {TextusReceptus} from './textus-receptus';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';

describe('TextusReceptus', () => {
  let component: TextusReceptus;
  let fixture: ComponentFixture<TextusReceptus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextusReceptus],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TextusReceptus);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
