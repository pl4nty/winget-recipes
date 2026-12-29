export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arixphp',
		repo: 'cli',
	},
	urls: [
		'https://github.com/arixphp/cli/releases/download/{version}/arix-{version}-windows-x64.zip',
	],
});
