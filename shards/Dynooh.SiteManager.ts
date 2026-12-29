export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://apps.dynooh.com/sitemanager/',
		regex: /dynooh-sitemanager-(\d+(?:\.\d+)+)-x64\.zip/i,
	},
	urls: ['https://apps.dynooh.com/downloads/dynooh-sitemanager-{version}-x64.zip'],
});
