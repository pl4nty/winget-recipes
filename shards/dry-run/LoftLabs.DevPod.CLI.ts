export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'loft-sh',
		repo: 'devpod',
	},
	urls: ['https://github.com/loft-sh/devpod/releases/download/v{version}/devpod-windows-amd64.exe'],
});
