export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'max-sixty',
		repo: 'worktrunk',
	},
	urls: [
		'https://github.com/max-sixty/worktrunk/releases/download/{github.rawTag}/worktrunk-x86_64-pc-windows-msvc.zip',
	],
	version: 'vv{version}',
});
