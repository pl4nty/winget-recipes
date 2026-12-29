export default defineShard({
	strategy: 'page-match',
	version: '{version}.0.0',
	pageMatch: {
		url: 'https://www.digitalvolcano.co.uk/dcchangelog.html',
		regex: /\s*Cleaner\s*v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.digitalvolcano.co.uk/download/DuplicateCleaner-Setup-5.msi'],
});
