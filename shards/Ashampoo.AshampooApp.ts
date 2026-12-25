export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.ashampoo.com/ashampoo_app.exe'],
		regex: /\/ashampoo_app_(?<version>\d+(?:\.\d+)+)\.exe$/i,
	},
});
