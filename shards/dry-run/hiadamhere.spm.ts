export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hiadamhere',
		repo: 'spm',
	},
	urls: [
		'https://github.com/hiadamhere/spm/releases/download/v{version}/spm-{version}-win-x64.zip',
	],
});
