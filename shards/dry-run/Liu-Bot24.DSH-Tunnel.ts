export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Liu-Bot24',
		repo: 'dsh-tunnel-client',
	},
	urls: [
		'https://github.com/Liu-Bot24/dsh-tunnel-client/releases/download/v{version}/DSH-Tunnel-Setup-{version}-x64.exe',
	],
});
