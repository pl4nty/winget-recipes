export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mantougg',
		repo: 'awem',
	},
	urls: ['https://github.com/mantougg/awem/releases/download/v{version}/awem-windows-amd64.exe'],
});
