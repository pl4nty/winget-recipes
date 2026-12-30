export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://edivect.com/',
		regex: /Edivect-v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://downloads.edivect.com/Edivect-v{version}.exe'],
});
