export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JPInert',
		repo: 'BT-KeepAlive',
		method: 'api-latest',
		assetRegex: /^keepalive_win\.exe$/,
	},
});
