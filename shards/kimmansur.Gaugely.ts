export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kimmansur',
		repo: 'gaugely',
	},
	urls: [
		'https://github.com/kimmansur/gaugely/releases/download/v{version}/Gaugely.exe',
	],
});
