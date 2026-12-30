import { newestRelease } from '../../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'PowerShell',
			repo: 'PowerShell',
			asset: /^PowerShellPreview-.*\.msixbundle$/,
			version: { tag: /^v(\d+\.\d+\.\d+-preview\.\d+)$/ },
		}),
	version: ({ version }) => version.replace(/\.0-preview\.(\d+)$/, '.$1.0'),
	urls: ({ data: { urls } }) => urls,
});
