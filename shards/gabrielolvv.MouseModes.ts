export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gabrielolvv',
		repo: 'mousemodes',
	},
	urls: [
		'https://github.com/gabrielolvv/mousemodes/releases/download/v{version}/MouseModes-Setup.exe',
	],
});
