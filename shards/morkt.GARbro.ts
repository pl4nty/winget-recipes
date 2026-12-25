export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'morkt',
		repo: 'GARbro',
	},
	urls: [
		'https://github.com/morkt/GARbro/releases/download/{github.rawTag}/GARbro-{github.rawTag}-setup.exe',
	],
});
