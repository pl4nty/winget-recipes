export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kibalab',
		repo: 'VRCLI',
	},
	urls: [
		'https://github.com/kibalab/VRCLI/releases/download/{github.rawTag}/VRCLI-{version}-win-x64-setup.exe',
	],
});
