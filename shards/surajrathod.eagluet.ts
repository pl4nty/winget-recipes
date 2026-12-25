export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'surajrathod',
		repo: 'eagluet',
	},
	urls: [
		'https://github.com/surajrathod/eagluet/releases/download/{github.rawTag}/eagluet-{version}.Setup.exe',
	],
});
