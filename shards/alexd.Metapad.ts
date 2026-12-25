export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://liquidninja.com/metapad/download.html',
		regex: /Version (\d+(?:\.\d+)+)\s*<\/td>/i,
	},
	urls: ['https://liquidninja.com/metapad/downloads/metapad{version|.|}.zip'],
});
