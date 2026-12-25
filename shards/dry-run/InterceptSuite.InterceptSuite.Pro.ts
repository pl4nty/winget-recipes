export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'InterceptSuite',
		repo: 'InterceptSuite',
	},
	urls: [
		'https://github.com/InterceptSuite/InterceptSuite/releases/download/v{version}/InterceptSuite-Pro-{version}-x64-Setup.exe',
	],
});
