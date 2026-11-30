import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { RoundService } from './round.service';

describe('RoundService', () => {
  let service: RoundService;

  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(RoundService);
    http = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('builds clip URLs on raw.githubusercontent.com', () => {
    expect(service.clipUrl('general', 'clips/1.ogg')).toBe(
      'https://raw.githubusercontent.com/Motorwagenn/pagescore-listen/main/rounds/general/clips/1.ogg',
    );
  });

  it('loads the round list through the GitHub REST API', async () => {
    const result = service.getRounds();
    const req = http.expectOne('https://api.github.com/repos/Motorwagenn/pagescore-listen/contents/rounds/index.json');
    expect(req.request.headers.get('Accept')).toBe('application/vnd.github.raw+json');
    req.flush([{ id: 'general', title: 'Demo', path: 'x' }]);
    expect(await result).toEqual([{ id: 'general', title: 'Demo', path: 'x' }]);
  });
});
