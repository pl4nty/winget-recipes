export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'siderolabs',
		repo: 'omni',
	},
	urls: [
		'https://github.com/siderolabs/omni/releases/download/v{version}/omnictl-windows-amd64.exe',
	],
});
