export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CrazyFigure',
		repo: 'MyTerminal',
	},
	urls: [
		'https://github.com/CrazyFigure/MyTerminal/releases/download/v{version}/MyTerminal_{version}_windows_x64-setup.exe',
	],
});
