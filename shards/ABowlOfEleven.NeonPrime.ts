export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ABowlOfEleven',
		repo: 'NeonPrime',
	},
	urls: [
		'https://github.com/ABowlOfEleven/NeonPrime/releases/download/{github.rawTag}/NeonPrime-{version}-Setup.msi',
	],
});
