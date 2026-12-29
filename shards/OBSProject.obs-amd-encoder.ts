export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'obsproject',
		repo: 'obs-amd-encoder',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*$)/,
		perPage: 100,
	},
	urls: [
		{
			url: 'https://github.com/obsproject/obs-amd-encoder/releases/download/{version}/obs-amd-encoder-{version}.0.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
