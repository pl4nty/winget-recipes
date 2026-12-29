export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DaveEuson',
		repo: 'netpals',
	},
	urls: [
		'https://github.com/DaveEuson/netpals/releases/download/v{version}/Netpals-Setup-{version}.exe',
	],
});
