export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '2Fivers',
		repo: 'lastdrop',
	},
	urls: [
		'https://github.com/2Fivers/lastdrop/releases/download/v{version}/Lastdrop-Setup.exe',
	],
});
