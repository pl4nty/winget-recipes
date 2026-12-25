export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://audacious-media-player.org/download',
		regex:
			/distfiles\.audacious-media-player\.org\/audacious-(?<version>\d+(?:\.\d+)+)-win32\.exe/i,
	},
	urls: [
		{
			url: 'https://distfiles.audacious-media-player.org/audacious-{version}-win32.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		source: 'github',
		owner: 'audacious-media-player',
		repo: 'audacious',
		tag: 'audacious-{version}',
	},
});
