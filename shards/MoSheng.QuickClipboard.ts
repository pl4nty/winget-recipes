export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mosheng1',
		repo: 'QuickClipboard',
	},
	urls: [
		'https://github.com/mosheng1/QuickClipboard/releases/download/v{version}/QuickClipboard_{version}_x64-setup.exe',
	],
});
