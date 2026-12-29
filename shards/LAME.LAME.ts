export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.rarewares.org/mp3-lame-bundle.php',
		regex: /files\/mp3\/lame-(\d+(?:\.\d+)+)-static-x64\.zip/i,
	},
	urls: [
		{
			url: 'https://www.rarewares.org/files/mp3/lame-{version}-static-win32.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.rarewares.org/files/mp3/lame-{version}-static-x64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.rarewares.org/mp3-lame-bundle.php',
	},
});
