export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Avinashkumar8694',
		repo: 'zero-cam-sharing',
	},
	urls: [
		'https://github.com/Avinashkumar8694/zero-cam-sharing/releases/download/v{version}/FabrixlyCamSharing-Setup-{version}-x64.exe',
	],
});
