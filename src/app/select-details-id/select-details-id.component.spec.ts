import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectDetailsIdComponent } from './select-details-id.component';

describe('SelectDetailsIdComponent', () => {
  let component: SelectDetailsIdComponent;
  let fixture: ComponentFixture<SelectDetailsIdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectDetailsIdComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectDetailsIdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
