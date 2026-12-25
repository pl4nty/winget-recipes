export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'moeru-ai',
		repo: 'airi',
	},
	urls: [
		'https://github.com/moeru-ai/airi/releases/download/v{version}/AIRI-{version}-windows-x64-setup.exe',
	],
});
