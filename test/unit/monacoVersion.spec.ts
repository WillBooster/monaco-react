import loader from '@willbooster/monaco-loader';

import packageJson from '../../package.json';

it('depends on the types of the Monaco version that the loader loads by default', () => {
  // jsdom adds the script without running it, so the load stays pending.
  loader.init().cancel();

  const url = document.querySelector<HTMLScriptElement>('script[src*="monaco-editor@"]')?.src;
  expect(url).toContain(`monaco-editor@${packageJson.dependencies['monaco-editor']}/`);
});
