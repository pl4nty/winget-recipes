export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'republic-global',
		repo: 'tenax-cli',
	},
	urls: [
		'https://github.com/republic-global/tenax-cli/releases/download/v{version}/tenax-windows-amd64.zip',
		'https://github.com/republic-global/tenax-cli/releases/download/v{version}/tenax-windows-arm64.zip',
	],
});
