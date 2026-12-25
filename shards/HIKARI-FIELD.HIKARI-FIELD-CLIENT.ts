export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://store.hikarifield.co.jp/client/download'],
		regex: /\/client\/HIKARI-FIELD-CLIENT-Setup-(\d+(?:\.\d+)+)\.zip$/i,
	},
});
