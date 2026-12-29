export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dtwinuz',
		repo: 'bitg',
	},
	urls: [
		'https://github.com/dtwinuz/bitg/releases/download/v{version}/bitg-{version}-x64.msi',
	],
});
