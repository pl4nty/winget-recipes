export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'phalladar',
		repo: 'Sitch',
	},
	urls: [
		'https://github.com/phalladar/Sitch/releases/download/v{version}/Sitch.exe',
	],
});
