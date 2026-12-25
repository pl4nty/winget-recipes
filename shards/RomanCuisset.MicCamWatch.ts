export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Roman-Cuisset',
		repo: 'miccamwatch',
	},
	urls: [
		'https://github.com/Roman-Cuisset/miccamwatch/releases/download/v{version}/miccamwatch-windows-x86_64.msi',
	],
});
