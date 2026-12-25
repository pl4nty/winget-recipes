export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'huanguan1978',
		repo: 'ft',
	},
	urls: [
		'https://github.com/huanguan1978/ft/releases/download/{github.rawTag}/ft-windows-x64-{version}.zip',
	],
});
