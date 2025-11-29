import { TruncatePipe } from './truncate.pipe';

describe('TruncatePipe', () => {
  const pipe = new TruncatePipe();

  it('повинен створити екземпляр', () => {
    expect(pipe).toBeTruthy();
  });

  it('повинен обрізати довгий текст', () => {
    const text = '1234567890123456789012345'; 
    expect(pipe.transform(text, 10)).toBe('1234567890...');
  });

  it('не повинен чіпати короткий текст', () => {
    expect(pipe.transform('Short', 10)).toBe('Short');
  });
});