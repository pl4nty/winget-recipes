export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'InterceptSuite',
		repo: 'ProxyBridge',
		tagRegex: /_Windows$/,
	},
	urls: [
		'https://github.com/InterceptSuite/ProxyBridge/releases/download/{github.rawTag}/ProxyBridge-Setup-{version}.exe',
	],
});
