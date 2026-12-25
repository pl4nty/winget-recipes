export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'parsify-dev',
		repo: 'desktop',
	},
	urls: [
		'https://github.com/parsify-dev/desktop/releases/download/{github.rawTag}/Parsify-{version}-win-x64.exe',
	],
});
