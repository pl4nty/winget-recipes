export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'saisai-web',
		repo: 'PATerminal',
	},
	urls: [
		'https://github.com/saisai-web/PATerminal/releases/download/v{version}/PATerminal_{version}_x64-setup.exe',
	],
});
