export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Parallax373',
		repo: 'messy',
	},
	urls: [
		'https://github.com/Parallax373/messy/releases/download/v{version}/Messy-Setup-{version}.exe',
	],
});
