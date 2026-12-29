export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.greatis.com/security/bootrescue.htm',
		regex: /<strong>(\d+(?:\.\d+)+)\s+[A-Z][a-z]+ \d{1,2} \d{4}<\/strong>/i,
	},
	urls: ['https://www.greatissoftware.com/bootrescue.zip'],
});
