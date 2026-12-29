export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'anasedf',
		repo: 'PimPid',
	},
	urls: [
		'https://github.com/anasedf/PimPid/releases/download/v{version}/PimPid.exe',
	],
});
