export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'martsg666',
		repo: 'qbPortWeaver',
	},
	urls: [
		'https://github.com/martsg666/qbPortWeaver/releases/download/v{version}/qbPortWeaver_{version}_Setup.msi',
	],
});
