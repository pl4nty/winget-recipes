export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'adedayo',
		repo: 'vantage',
	},
	urls: [
		'https://github.com/adedayo/vantage/releases/download/v{version}/vantage_{version}_windows_arm64.zip',
		'https://github.com/adedayo/vantage/releases/download/v{version}/vantage_{version}_windows_amd64.zip',
	],
});
