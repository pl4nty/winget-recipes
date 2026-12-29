export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'scrambletools',
		repo: 'prev',
	},
	urls: [
		'https://github.com/scrambletools/prev/releases/download/v{version}/prev-{version}-x64.msi',
		'https://github.com/scrambletools/prev/releases/download/v{version}/prev-{version}-arm64.msi',
	],
});
