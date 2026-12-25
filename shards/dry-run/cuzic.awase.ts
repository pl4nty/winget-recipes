export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cuzic',
		repo: 'awase',
	},
	urls: ['https://github.com/cuzic/awase/releases/download/v{version}/awase-{version}-x64.msi'],
});
