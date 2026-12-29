export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.bitrecover.com/aadhaar-card-password-remover/',
		regex: /Version :<\/span>\s*(\d+(?:\.\d+)+)<\/p>/i,
	},
	urls: [
		{
			url: 'https://dl.bitrecover.com/bitrecover-aadhaar-card-password-remover.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.bitrecover.com/aadhaar-card-password-remover/',
	},
});
