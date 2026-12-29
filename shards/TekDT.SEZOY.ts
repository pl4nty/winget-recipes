export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tekdt',
		repo: 'sezoybin',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/tekdt/sezoybin/releases/download/v{version}/SEZOY_beta.msi',
	],
});
