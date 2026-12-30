export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ILikeHostingServices',
		repo: 'Screencap-Documentation-Tool',
	},
	urls: [
		'https://github.com/ILikeHostingServices/Screencap-Documentation-Tool/releases/download/v{version}/Screencap-Documentation-Tool-v{version}-windows-x64-setup.exe',
		'https://github.com/ILikeHostingServices/Screencap-Documentation-Tool/releases/download/v{version}/Screencap-Documentation-Tool-v{version}-windows-arm64-setup.exe',
	],
});
