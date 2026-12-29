export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.2048quantix.com/en/solutions/remote',
		regex: /reVersion":"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://remote.2048quantix.com/download/QuantixRemoto-{version}-x86_64.msi'],
});
