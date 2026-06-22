import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClienteAlteracaoComponent } from './cliente-alteracao.component';

describe('ClienteAlteracaoComponent', () => {
  let component: ClienteAlteracaoComponent;
  let fixture: ComponentFixture<ClienteAlteracaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [ClienteAlteracaoComponent]
})
    .compileComponents();

    fixture = TestBed.createComponent(ClienteAlteracaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
