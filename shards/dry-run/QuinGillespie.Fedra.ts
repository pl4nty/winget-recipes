export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'trypsynth',
		repo: 'fedra',
	},
	urls: [
		'https://github.com/trypsynth/fedra/releases/download/v{version}/fedra_setup-x64.exe',
		'https://github.com/trypsynth/fedra/releases/download/v{version}/fedra_setup-arm64.exe',
	],
});
