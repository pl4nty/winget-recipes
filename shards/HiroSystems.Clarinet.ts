export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stx-labs',
		repo: 'clarinet',
	},
	urls: [
		'https://github.com/stx-labs/clarinet/releases/download/v{version}/clarinet-windows-x64.zip',
	],
});
