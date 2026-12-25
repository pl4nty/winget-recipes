export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dfetch-org',
		repo: 'dfetch',
	},
	urls: [
		'https://github.com/dfetch-org/dfetch/releases/download/{version}/dfetch-{version}-win.msi',
	],
});
