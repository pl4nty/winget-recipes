export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://greatis.com/stopupdates10/',
		regex: /Version:\s*(\d+\.\d+\.\d{4}\.\d+)\s*\(Date:/i,
	},
	urls: ['https://www.greatissoftware.com/stopupdates10.zip'],
	replace: true,
});
