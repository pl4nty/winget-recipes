export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'molr-ai',
		repo: 'molr',
	},
	urls: [
		'https://github.com/molr-ai/molr/releases/download/v{version}/molr-desktop_{version}_win32-amd64_full.exe',
	],
});
