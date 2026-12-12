const { pathToFileURL } = require('url');
const esbuild = require('esbuild');

module.exports = {
  process(sourceText, sourcePath) {
    const loader = sourcePath.endsWith('.ts') ? 'ts' : 'js';
    const result = esbuild.transformSync(sourceText, {
      loader,
      format: 'cjs',
      target: 'node20',
      sourcemap: 'inline',
      sourcefile: sourcePath,
      define: {
        'import.meta.url': JSON.stringify(pathToFileURL(sourcePath).href),
      },
    });
    return { code: result.code };
  },
};
