export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DiRoots-Limited',
		repo: 'DiRoots.ProSheets.Releases',
	},
	urls: [
		'https://github.com/DiRoots-Limited/DiRoots.ProSheets.Releases/releases/download/{github.rawTag}/ProSheets-{version}.exe',
	],
});
