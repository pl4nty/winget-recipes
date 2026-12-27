export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Addy10s',
		repo: 'wretch',
	},
	urls: [
		'https://github.com/Addy10s/wretch/releases/download/v{version}/wretch-release-{version}.exe',
	],
});
