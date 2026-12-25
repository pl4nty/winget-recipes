export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thomasbachem',
		repo: 'powcal-releases',
	},
	urls: [
		'https://github.com/thomasbachem/powcal-releases/releases/download/v{version}/PowCal-{version}-Windows-Setup.exe',
	],
});
