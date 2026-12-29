export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'quierapro',
		repo: 'quiera-island',
	},
	urls: [
		'https://github.com/quierapro/quiera-island/releases/download/v{version}/Quiera-Setup-x64.exe',
	],
});
