export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ooni',
		repo: 'probe-multiplatform',
	},
	urls: [
		'https://github.com/ooni/probe-multiplatform/releases/download/v{version}/OONI-Probe-{version}.exe',
	],
});
