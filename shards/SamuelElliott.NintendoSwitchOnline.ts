export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'samuelthomas2774',
		repo: 'nxapi',
	},
	urls: [
		'https://github.com/samuelthomas2774/nxapi/releases/download/{github.rawTag}/Nintendo.Switch.Online.Setup.{version}.exe',
	],
});
