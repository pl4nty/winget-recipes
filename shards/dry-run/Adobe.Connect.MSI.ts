export default defineShard({
	strategy: 'redirect-match',
	version: '{version|_|.}',
	redirectMatch: {
		url: ['https://www.adobe.com/go/Connect11msi'],
		regex: /ConnectApp11_20(\d+(?:_\d+)+)/i,
	},
});
