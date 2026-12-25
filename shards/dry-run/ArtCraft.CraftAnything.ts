export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'storytold',
		repo: 'craft-anything',
	},
	urls: [
		'https://github.com/storytold/craft-anything/releases/download/v{version}/craft-anything-{version}-windows-x64.msi',
		'https://github.com/storytold/craft-anything/releases/download/v{version}/craft-anything-{version}-windows-arm64.msi',
	],
});
