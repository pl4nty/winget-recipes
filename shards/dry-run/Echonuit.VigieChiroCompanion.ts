export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'echonuit',
		repo: 'vigiechiro-pr-companion',
	},
	urls: [
		'https://github.com/echonuit/vigiechiro-pr-companion/releases/download/v{version}/VigieChiroCompanion-{version}-x64.msi',
	],
});
