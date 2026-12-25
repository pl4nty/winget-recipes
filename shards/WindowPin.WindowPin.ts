export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://api.windowpin.com/v1/download?channel=stable&src=direct'],
		regex: /\/stable\/(?<version>\d+(?:\.\d+)+)\/WindowPin-\d+(?:\.\d+)+-win-x64\.exe$/i,
	},
});
