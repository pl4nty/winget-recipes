export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ngudbhav',
		repo: 'Webkiosk-Wrapper',
	},
	urls: [
		'https://github.com/ngudbhav/Webkiosk-Wrapper/releases/download/{github.rawTag}/Setup-x64.exe',
		'https://github.com/ngudbhav/Webkiosk-Wrapper/releases/download/{github.rawTag}/Setup-x86.exe',
	],
});
