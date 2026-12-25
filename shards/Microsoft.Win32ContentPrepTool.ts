export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'Microsoft-Win32-Content-Prep-Tool',
	},
	urls: [
		'https://github.com/microsoft/Microsoft-Win32-Content-Prep-Tool/archive/refs/tags/{github.rawTag}.zip',
	],
});
