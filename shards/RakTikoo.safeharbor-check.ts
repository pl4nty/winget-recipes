export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RakTikoo',
		repo: 'safeharbor-check',
	},
	urls: [
		'https://github.com/RakTikoo/safeharbor-check/releases/download/v{version}/safeharbor-check.exe',
	],
});
