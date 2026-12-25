export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nepnep39',
		repo: 'neofetch-win',
	},
	urls: [
		'https://github.com/nepnep39/neofetch-win/releases/download/{github.rawTag}/neofetch{version|.|}.msi',
	],
});
