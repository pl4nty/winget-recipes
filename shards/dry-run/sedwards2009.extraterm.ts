export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sedwards2009',
		repo: 'extraterm',
	},
	urls: [
		'https://github.com/sedwards2009/extraterm/releases/download/v{version}/extratermqt-setup-{version}.exe',
	],
});
