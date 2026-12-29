export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'poola-vii',
		repo: 'TwoTile-releases',
	},
	urls: [
		'https://github.com/poola-vii/TwoTile-releases/releases/download/v{version}/TwoTile.exe',
	],
});
