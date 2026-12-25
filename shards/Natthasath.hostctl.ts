export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'natthasath',
		repo: 'hostctl',
	},
	urls: ['https://github.com/natthasath/hostctl/releases/download/v{version}/hostctl.exe'],
});
