export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'UniRate-API',
		repo: 'unirate-cli',
	},
	urls: [
		'https://github.com/UniRate-API/unirate-cli/releases/download/v{version}/unirate_{version}_windows_amd64.zip',
		'https://github.com/UniRate-API/unirate-cli/releases/download/v{version}/unirate_{version}_windows_arm64.zip',
	],
});
