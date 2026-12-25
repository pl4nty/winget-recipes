export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'roethlar',
		repo: 'songr',
	},
	urls: [
		'https://github.com/roethlar/songr/releases/download/v{version}/Songr.Setup.{version}.exe',
	],
});
