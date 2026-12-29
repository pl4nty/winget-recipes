export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://crawlcove.com',
		regex: /\s*\d+-\d+S\d+\.\d+\s*\d+\s*\d+\s*\d+zm-(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://crawlcove.com/updates/Crawl-Cove-{version}.0-Setup.exe'],
});
