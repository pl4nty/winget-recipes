export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Y-ASLant',
		repo: 'ElegantClipboard',
	},
	urls: [
		'https://github.com/Y-ASLant/ElegantClipboard/releases/download/v{version}/ElegantClipboard_{version}_x64-setup.exe',
		'https://github.com/Y-ASLant/ElegantClipboard/releases/download/v{version}/ElegantClipboard_{version}_arm64-setup.exe',
	],
});
