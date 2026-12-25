export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.toptensoftware.com/vboxheadlesstray/',
		regex: /downloads\/VBoxHeadlessTray(?<version>(?<a>\d)(?<b>\d)(?<c>\d+))Setup\.exe/i,
	},
	version: '{captures.a}.{captures.b}.{captures.c}',
	urls: [
		{
			url: 'https://www.toptensoftware.com/downloads/VBoxHeadlessTray{captures.version}Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.toptensoftware.com/vboxheadlesstray/',
	},
});
