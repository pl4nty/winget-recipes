export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LGUG2Z',
		repo: 'komorebi',
	},
	urls: [
		'https://github.com/LGUG2Z/komorebi/releases/download/v{version}/komorebi-{version}-x86_64.msi',
		'https://github.com/LGUG2Z/komorebi/releases/download/v{version}/komorebi-{version}-aarch64.msi',
	],
});
