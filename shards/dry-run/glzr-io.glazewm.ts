export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'glzr-io',
		repo: 'glazewm',
	},
	urls: ['https://github.com/glzr-io/glazewm/releases/download/v{version}/glazewm-v{version}.exe'],
});
