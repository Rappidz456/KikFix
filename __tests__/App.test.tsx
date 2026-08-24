/**
 * Lightweight smoke test — avoids mounting the full native App tree in CI.
 */
describe('KikFix project smoke', () => {
  it('exposes package identity', () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const pkg = require('../package.json');
    expect(pkg.name).toBe('KikFix');
  });
});
