export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DiRoots-Limited',
		repo: 'DiRoots.One.Releases',
	},
	urls: [
		'https://github.com/DiRoots-Limited/DiRoots.One.Releases/releases/download/v{version}/DiRoots.One-{version}.msi.silent-only.zip',
	],
});
