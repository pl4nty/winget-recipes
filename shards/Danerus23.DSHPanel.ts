export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Danerus23',
		repo: 'dsh-panel',
	},
	urls: [
		'https://github.com/Danerus23/dsh-panel/releases/download/v{version}/dsh-panel-setup.exe',
	],
});
