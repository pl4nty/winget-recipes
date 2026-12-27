export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chezhe',
		repo: 'aleph-desktop',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/chezhe/aleph-desktop/releases/download/v{version}/aleph_{version}_x64_en-US.msi',
	],
});
