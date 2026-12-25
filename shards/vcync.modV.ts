export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vcync',
		repo: 'modV',
	},
	urls: [
		'https://github.com/vcync/modV/releases/download/{github.rawTag}/modV.Setup.{version}.exe',
	],
});
