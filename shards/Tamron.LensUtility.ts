export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.tamron.com/global/consumer/support/download/lensutility/',
		regex: /TAMRON Lens Utility (\d+(?:\.\d+)+) Setup\.exe/i,
	},
	urls: [
		{
			url: 'https://tamron.cdngc.net/lensutility/utility/TAMRON%20Lens%20Utility%20{version}%20Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.tamron.com/global/consumer/support/download/lensutility/',
	},
});
