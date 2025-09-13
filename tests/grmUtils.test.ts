import { parseMusicContracts, filterContracts, MusicContract } from '../src/server/api/utils/grmUtils';

const musicText = `
Artist|Title|Usages|StartDate|EndDate
A|Song1|digital download|2022-01-01|
B|Song2|streaming|2022-01-01|2022-12-31
C|Song3|digital download, streaming|2023-01-01|2023-12-31
D|Song4|digital download|2021-01-01|2021-12-31
E|Song5|streaming|2023-05-01|
`;

describe('GRM parsing and filtering - Complete Tests', () => {

  test('iTunes filters usages correctly and by active date', () => {
    const musicContracts: MusicContract[] = parseMusicContracts(musicText, 'iTunes');
    const result = filterContracts(musicContracts, '2022-06-01');

    expect(result.length).toBe(1);
    expect(result[0].Title).toBe('Song1');
    expect(result[0].Usages).toEqual(['digital download']);
  });

  test('YouTube filters usages correctly and by active date', () => {
    const musicContracts: MusicContract[] = parseMusicContracts(musicText, 'YouTube');
    const result = filterContracts(musicContracts, '2022-06-01');

    expect(result.length).toBe(1);
    expect(result[0].Title).toBe('Song2');
    expect(result[0].Usages).toEqual(['streaming']);
  });

  test('Contracts outside date range are excluded', () => {
    const musicContracts: MusicContract[] = parseMusicContracts(musicText, 'iTunes');
    const result = filterContracts(musicContracts, '2020-06-01');

    expect(result.length).toBe(0);
  });

  test('Contracts with multiple usages keep only the partner usage', () => {
    const musicContracts: MusicContract[] = parseMusicContracts(musicText, 'YouTube');
    const result = filterContracts(musicContracts, '2023-06-01');

    expect(result.length).toBe(2); 
    expect(result[0].Usages).toEqual(['streaming']);
    expect(result[1].Usages).toEqual(['streaming']);
  });

    test('Contracts with no usages left after partner filter are excluded for YouTube', () => {
        const musicContracts: MusicContract[] = parseMusicContracts(musicText, 'YouTube');
        const result = filterContracts(musicContracts, '2023-06-01');
        expect(result.some(c => c.Title === 'Song1')).toBe(false);
    });


  test('Contracts with empty EndDate are considered active indefinitely', () => {
    const musicContracts: MusicContract[] = parseMusicContracts(musicText, 'iTunes');
    const result = filterContracts(musicContracts, '2030-01-01');

    expect(result.some(c => c.Title === 'Song1')).toBe(true);
  });
});
