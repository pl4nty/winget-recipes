export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jolly-jive',
		repo: 'nexpinger',
	},
	urls: [
		'https://github.com/jolly-jive/nexpinger/releases/download/v{version}/nexpinger.exe',
	],
});
