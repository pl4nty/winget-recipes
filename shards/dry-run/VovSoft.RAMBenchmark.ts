export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/ram-benchmark/',
		regex: /<span class="notranslate">RAM Benchmark (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/ram-benchmark.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/ram-benchmark-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/ram-benchmark/',
	},
});
