export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SunJary',
		repo: 'NetAssistant',
	},
	urls: [
		'https://github.com/SunJary/NetAssistant/releases/download/v{version}/netassistant-windows-x86_64-setup.exe',
	],
});
