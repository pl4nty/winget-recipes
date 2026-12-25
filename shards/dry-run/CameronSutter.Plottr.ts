export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cameronsutter',
		repo: 'plottr_electron',
	},
	urls: [
		'https://github.com/cameronsutter/plottr_electron/releases/download/v{version}/Plottr-win-installer-latest.exe',
	],
});
