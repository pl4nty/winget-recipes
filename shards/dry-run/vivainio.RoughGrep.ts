export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vivainio',
		repo: 'RoughGrep',
	},
	urls: [
		'https://github.com/vivainio/RoughGrep/releases/download/v{version}/RoughGrep-{version}.zip',
	],
});
