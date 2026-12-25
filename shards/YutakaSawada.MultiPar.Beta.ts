export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Yutaka-Sawada',
		repo: 'MultiPar',
	},
	urls: [
		'https://github.com/Yutaka-Sawada/MultiPar/releases/download/v{version}/MultiPar{version|.|}_setup.exe',
	],
});
