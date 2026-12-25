export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shakaran',
		repo: 'whatly',
	},
	urls: [
		'https://github.com/shakaran/whatly/releases/download/v{version}/whatly-{version}-x64.msi',
	],
});
