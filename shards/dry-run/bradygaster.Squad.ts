export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'github',
		repo: 'squad',
	},
	urls: [
		'https://github.com/github/squad/releases/download/{github.rawTag}/squad-win32-arm64.zip',
		'https://github.com/github/squad/releases/download/{github.rawTag}/squad-win32-x64.zip',
	],
});
