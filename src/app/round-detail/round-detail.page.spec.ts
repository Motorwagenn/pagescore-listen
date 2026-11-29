import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RoundDetailPage } from './round-detail.page';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('RoundDetailPage', () => {
  let component: RoundDetailPage;
  let fixture: ComponentFixture<RoundDetailPage>;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    fixture = TestBed.createComponent(RoundDetailPage);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('id', 'general');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
