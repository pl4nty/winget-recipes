export default defineShard({
	strategy: 'redirect-match',
	version: '{version|_|.}',
	redirectMatch: {
		url: ['https://www.adobe.com/go/Connect11AppStandalone'],
		regex: /ConnectAppSetup11_(20\d+(?:_\d+)+)/i,
	},
});
