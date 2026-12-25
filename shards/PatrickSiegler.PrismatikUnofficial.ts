export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'psieg',
		repo: 'Lightpack',
	},
	urls: [
		'https://github.com/psieg/Lightpack/releases/download/{github.rawTag}/Prismatik.unofficial.64bit.Setup.{version}.exe',
	],
});
