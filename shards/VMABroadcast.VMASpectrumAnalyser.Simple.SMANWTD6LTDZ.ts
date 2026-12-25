export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vma-broadcast.com/download/',
		regex:
			/\/wp-content\/uploads\/(?<path>\d{4}\/\d{2}\/VMA-Simple-Spectrum-Analyzer-(?<version>\d{4}-\d{2}-\d{2})\.zip)/i,
	},
	urls: [
		{
			url: 'https://vma-broadcast.com/wp-content/uploads/{captures.path}',
			overrides: {
				Architecture: 'neutral',
			},
			nestedInstallerMatches: ['VMA Simple Spectrum Analyser.exe'],
		},
	],
});
