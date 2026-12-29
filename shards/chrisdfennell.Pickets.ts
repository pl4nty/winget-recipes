export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chrisdfennell',
		repo: 'Pickets',
	},
	urls: [
		'https://github.com/chrisdfennell/Pickets/releases/download/v{version}/Pickets-x64.msi',
		'https://github.com/chrisdfennell/Pickets/releases/download/v{version}/Pickets-arm64.msi',
	],
});
