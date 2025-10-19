import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GameUi } from './game-ui';

describe('GameUi', () => {
  let component: GameUi;
  let fixture: ComponentFixture<GameUi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GameUi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GameUi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
