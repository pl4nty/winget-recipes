export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'due2-app',
		repo: 'due2-releases',
		tagRegex: /^due2-v/,
	},
	urls: [
		'https://github.com/due2-app/due2-releases/releases/download/{github.rawTag}/due2-{version}-windows-x64-setup.exe',
		'https://github.com/due2-app/due2-releases/releases/download/{github.rawTag}/due2-{version}-windows-arm64-setup.exe',
	],
});
