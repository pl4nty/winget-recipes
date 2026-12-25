export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bsharper',
		repo: 'atv-desktop-remote',
	},
	urls: [
		'https://github.com/bsharper/atv-desktop-remote/releases/download/{github.rawTag}/ATV.Remote.Setup.{version}.exe',
	],
});
