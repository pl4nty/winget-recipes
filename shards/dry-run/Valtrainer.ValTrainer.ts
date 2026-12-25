export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'idoraz1',
		repo: 'ValTrainer',
	},
	urls: [
		'https://github.com/idoraz1/ValTrainer/releases/download/v{version}/ValTrainer-{version}-Setup.exe',
	],
});
