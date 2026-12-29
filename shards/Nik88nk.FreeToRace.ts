export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Nik88nk',
		repo: 'freetorace',
	},
	urls: [
		'https://github.com/Nik88nk/freetorace/releases/download/v{version}/FreeToRace-Setup.exe',
	],
});
