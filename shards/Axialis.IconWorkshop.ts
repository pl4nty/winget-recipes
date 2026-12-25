export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.axialis.com/download/iw.html',
		regex: /var i3v = "(\d+\.\d+)"/i,
	},
	version: '{version}.0',
	urls: [
		{
			url: 'https://www.axialis.com/downloads/IconWorkshop-Pro-32-bit.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.axialis.com/downloads/IconWorkshop-Pro.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.axialis.com/iconworkshop/',
	},
});
