export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LGUG2Z',
		repo: 'komokana',
	},
	urls: [
		'https://github.com/LGUG2Z/komokana/releases/download/v{version}/komokana-{version}-x86_64.msi',
		'https://github.com/LGUG2Z/komokana/releases/download/v{version}/komokana-{version}-aarch64.msi',
	],
});
