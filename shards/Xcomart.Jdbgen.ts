export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xcomart',
		repo: 'jdbgen',
	},
	urls: ['https://github.com/xcomart/jdbgen/releases/download/v{version}/jdbgen-{version}.msi'],
});
