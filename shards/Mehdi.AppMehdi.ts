export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MehdiDinari',
		repo: 'mehdi-winget-source',
	},
	urls: [
		'https://github.com/MehdiDinari/mehdi-winget-source/releases/download/{github.rawTag}/AppMehdi.exe',
	],
});
