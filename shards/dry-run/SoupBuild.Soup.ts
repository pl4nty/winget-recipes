export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'soup-build',
		repo: 'soup',
	},
	urls: [
		'https://github.com/soup-build/soup/releases/download/v{version}/soup-build-windows-x64.msi',
	],
});
