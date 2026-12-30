export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sigmashakeinc',
		repo: 'desktop',
		method: 'api-sort',
		tagRegex: /^windows-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/sigmashakeinc/desktop/releases/download/{github.rawTag}/SigmaShakeDesktop-Setup-{version}.exe',
	],
});
