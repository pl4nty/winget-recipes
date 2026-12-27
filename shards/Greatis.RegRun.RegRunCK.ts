export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.greatis.com/security/download.htm',
		regex: /RegRunCK (\d+(?:\.\d+)+) \(/i,
	},
	urls: ['https://www.greatis.com/regrunck.exe'],
	replace: true,
});
