export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'opendsc',
		repo: 'opendsc',
	},
	urls: [
		'https://github.com/opendsc/opendsc/releases/download/v{version}/OpenDSC.Resources.Windows.Portable-{version}.zip',
	],
});
