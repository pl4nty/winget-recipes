export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tekdt',
		repo: 'sezoybin',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*-beta$)/,
		perPage: 100,
	},
	urls: [
		{
			url: 'https://github.com/tekdt/sezoybin/releases/download/v{version}/SEZOY_beta.msi',
			overrides: { Architecture: 'x64' },
		},
	],
});
