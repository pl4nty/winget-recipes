export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gjnail',
		repo: 'heft',
	},
	urls: [
		'https://github.com/gjnail/heft/releases/download/v{version}/heft-{version}-windows-x86_64.zip',
	],
});
