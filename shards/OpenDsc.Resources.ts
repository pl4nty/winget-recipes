export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'opendsc',
		repo: 'opendsc',
	},
	urls: [
		'https://github.com/opendsc/opendsc/releases/download/{github.rawTag}/OpenDSC.Resources-{version}.msi',
	],
});
