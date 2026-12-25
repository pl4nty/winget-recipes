export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kuestenlogik',
		repo: 'Bowire',
	},
	urls: [
		'https://github.com/Kuestenlogik/Bowire/releases/download/v{version}/Bowire-{version}-x64.msi',
		'https://github.com/Kuestenlogik/Bowire/releases/download/v{version}/Bowire-{version}-arm64.msi',
	],
});
