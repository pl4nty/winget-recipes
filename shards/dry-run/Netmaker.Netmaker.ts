export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gravitl',
		repo: 'netmaker',
	},
	urls: [
		'https://github.com/gravitl/netmaker/releases/download/v{version}/nmctl-windows-amd64.exe',
	],
});
