import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KeyVersions } from './key-versions';

describe('KeyVersions', () => {
  let component: KeyVersions;
  let fixture: ComponentFixture<KeyVersions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KeyVersions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KeyVersions);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
