export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EverythingSuckz',
		repo: 'Dashio',
	},
	urls: [
		'https://github.com/EverythingSuckz/Dashio/releases/download/v{version}/Dashio-Setup-{version}-x64.exe',
	],
});
