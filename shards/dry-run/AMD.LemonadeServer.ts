export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lemonade-sdk',
		repo: 'lemonade',
	},
	urls: [
		'https://github.com/lemonade-sdk/lemonade/releases/download/v{version}/lemonade-server-minimal.msi',
	],
});
