export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MetaCubeX',
		repo: 'mihomo',
	},
	urls: [
		'https://github.com/MetaCubeX/mihomo/releases/download/v{version}/mihomo-windows-amd64-v1-v{version}.zip',
	],
});
