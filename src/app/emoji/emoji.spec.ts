import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Emoji } from './emoji';

describe('Emoji', () => {
  let component: Emoji;
  let fixture: ComponentFixture<Emoji>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Emoji]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Emoji);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
