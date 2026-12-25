export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fmuecke',
		repo: 'ExeBundle',
	},
	urls: [
		'https://github.com/fmuecke/ExeBundle/releases/download/{github.rawTag}/ExeBundle-{version}-x64.zip',
	],
});
