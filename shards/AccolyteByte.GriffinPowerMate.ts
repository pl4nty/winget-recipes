export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'accolytebyte',
		repo: 'griffinpowermate',
	},
	urls: [
		'https://github.com/accolytebyte/griffinpowermate/releases/download/{github.rawTag}/PowerMate.exe',
	],
});
