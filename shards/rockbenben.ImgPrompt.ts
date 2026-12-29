export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rockbenben',
		repo: 'img-prompt',
		method: 'api-sort',
		tagRegex: /^v?(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/rockbenben/img-prompt/releases/download/v{version}/img-prompt_{version}_x64-setup.exe',
	],
});
