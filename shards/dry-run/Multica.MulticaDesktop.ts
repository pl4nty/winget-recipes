export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'multica-ai',
		repo: 'multica',
	},
	urls: [
		'https://github.com/multica-ai/multica/releases/download/v{version}/multica-desktop-{version}-windows-x64.exe',
		'https://github.com/multica-ai/multica/releases/download/v{version}/multica-desktop-{version}-windows-arm64.exe',
	],
});
