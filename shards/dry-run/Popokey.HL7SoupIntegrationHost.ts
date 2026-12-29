export default defineShard({
	strategy: 'page-match',
	version: '{version}.0.0',
	pageMatch: {
		url: 'https://www.integrationsoup.com/download.html',
		regex: /">Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.integrationsoup.com/downloads/hl7%20soup%20integration%20host.msi'],
});
