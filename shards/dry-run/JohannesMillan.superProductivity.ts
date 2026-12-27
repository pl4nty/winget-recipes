export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'super-productivity',
		repo: 'super-productivity',
	},
	urls: [
		'https://github.com/super-productivity/super-productivity/releases/download/{github.rawTag}/Super-Productivity-Setup-x64.exe',
		'https://github.com/super-productivity/super-productivity/releases/download/{github.rawTag}/Super-Productivity-Setup-arm64.exe',
	],
});
