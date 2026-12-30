export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jamestjsp',
		repo: 'ergoview',
	},
	urls: [
		'https://github.com/jamestjsp/ergoview/releases/download/{github.rawTag}/ergoview_{version}_windows_amd64.zip',
		'https://github.com/jamestjsp/ergoview/releases/download/{github.rawTag}/ergoview_{version}_windows_arm64.zip',
	],
});
