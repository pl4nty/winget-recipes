export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Avinashkumar8694',
		repo: 'ZeroMDroid-Apps',
	},
	urls: [
		'https://github.com/Avinashkumar8694/ZeroMDroid-Apps/releases/download/v{version}/ZeroMDroid-Setup-{version}-x64.exe',
		'https://github.com/Avinashkumar8694/ZeroMDroid-Apps/releases/download/v{version}/ZeroMDroid-Setup-{version}-arm64.exe',
	],
});
