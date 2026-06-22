import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClienteExclusaoComponent } from './cliente-exclusao.component';

describe('ClienteExclusaoComponent', () => {
  let component: ClienteExclusaoComponent;
  let fixture: ComponentFixture<ClienteExclusaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [ClienteExclusaoComponent]
})
    .compileComponents();
    
    fixture = TestBed.createComponent(ClienteExclusaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
