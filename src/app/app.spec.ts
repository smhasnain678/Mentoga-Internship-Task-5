import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render components', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    // Check that the app renders the header component
    expect(compiled.querySelector('app-header')).toBeTruthy();
    // Check that the app renders the search component
    expect(compiled.querySelector('app-search')).toBeTruthy();
    // Check that the app renders the forecast component
    expect(compiled.querySelector('app-forecast')).toBeTruthy();
    // Check that the app renders the footer component
    expect(compiled.querySelector('app-footer')).toBeTruthy();
  });
});
