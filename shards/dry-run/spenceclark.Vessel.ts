export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'spenceclark',
		repo: 'Vessel',
	},
	urls: [
		'https://github.com/spenceclark/Vessel/releases/download/{github.rawTag}/vessel-{version}-win-x64.zip',
	],
});
