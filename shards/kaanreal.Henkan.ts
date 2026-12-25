export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kaanreal',
		repo: 'henkan',
	},
	urls: [
		'https://github.com/kaanreal/henkan/releases/download/{github.rawTag}/Henkan-{github.rawTag}-windows-setup.exe',
	],
});
