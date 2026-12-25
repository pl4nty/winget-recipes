export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vitorpamplona',
		repo: 'amethyst',
	},
	urls: [
		'https://github.com/vitorpamplona/amethyst/releases/download/v{version}/amethyst-desktop-{version}-windows-x64.msi',
	],
});
