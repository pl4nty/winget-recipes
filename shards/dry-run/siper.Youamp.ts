export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'siper',
		repo: 'Youamp',
	},
	urls: ['https://github.com/siper/Youamp/releases/download/v{version}/Youamp-{version}.msi'],
});
