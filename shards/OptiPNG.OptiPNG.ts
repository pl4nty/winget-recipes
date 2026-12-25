export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'optipng',
		file: 'optipng-{version}-win64.zip',
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/optipng/files/OptiPNG/optipng-{version}/optipng-{version}-win32.zip/download',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://sourceforge.net/projects/optipng/files/OptiPNG/optipng-{version}/optipng-{version}-win64.zip/download',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://optipng.sourceforge.net/history.txt',
	},
});
