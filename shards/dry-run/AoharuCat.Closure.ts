export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AoharuCat',
		repo: 'Closure',
	},
	urls: [
		'https://github.com/AoharuCat/Closure/releases/download/v{version}/Closure-Setup-{version}.exe',
	],
});
