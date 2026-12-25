export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vma-broadcast.com/download/',
		regex:
			/\/wp-content\/uploads\/(?<path>\d{4}\/\d{2}\/VMA-Spectrum-Analyser-for-TinySA-(?<version>\d{4}-\d{2}-\d{2})\.zip)/i,
	},
	urls: [
		{
			url: 'https://vma-broadcast.com/wp-content/uploads/{captures.path}',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['VMA Spectrum Analyser for TinySA.exe'],
		},
	],
});
