export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Teraskull',
		repo: 'PyDebloatX',
	},
	urls: [
		'https://github.com/Teraskull/PyDebloatX/releases/download/{github.rawTag}/PyDebloatX_setup.exe',
	],
});
