export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://allplayer.com/Download/ALLPlayerX-x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://allplayer.com/Download/ALLPlayerX-ARM64.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.allplayer.com/changelog',
	},
});
