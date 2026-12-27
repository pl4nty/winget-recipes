export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chris-mclennan',
		repo: 'mnml',
	},
	urls: [
		'https://github.com/chris-mclennan/mnml/releases/download/{github.rawTag}/mnml-x86_64-pc-windows-gnu.msi',
	],
	version: 'vv{version}',
});
