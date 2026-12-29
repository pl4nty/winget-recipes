export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rsjsoftwareltd',
		repo: 'groundskeeper',
	},
	urls: [
		'https://github.com/rsjsoftwareltd/groundskeeper/releases/download/v{version}/GroundskeeperSetup.exe',
	],
});
