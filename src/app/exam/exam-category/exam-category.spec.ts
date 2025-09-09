import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExamCategory } from './exam-category';

describe('ExamCategory', () => {
  let component: ExamCategory;
  let fixture: ComponentFixture<ExamCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExamCategory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExamCategory);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
