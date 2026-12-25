export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'infracost',
		repo: 'infracost',
	},
	urls: [
		'https://github.com/infracost/infracost/releases/download/v{version}/infracost-windows-amd64.zip',
		'https://github.com/infracost/infracost/releases/download/v{version}/infracost-windows-arm64.zip',
	],
});
