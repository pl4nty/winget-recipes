export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'k3d-io',
		repo: 'k3d',
	},
	urls: ['https://github.com/k3d-io/k3d/releases/download/v{version}/k3d-windows-amd64.exe'],
});
