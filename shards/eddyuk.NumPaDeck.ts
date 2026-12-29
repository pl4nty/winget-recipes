export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eddyuk',
		repo: 'NumPaDeck',
	},
	urls: [
		'https://github.com/eddyuk/NumPaDeck/releases/download/v{version}/NumPaDeck-Setup-{version}.exe',
	],
});
