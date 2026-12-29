export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '099popovB2c',
		repo: 'OpenToolbox',
	},
	urls: [
		'https://github.com/099popovB2c/OpenToolbox/releases/download/v{version}/OpenToolbox.exe',
	],
});
