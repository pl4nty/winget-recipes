export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'manfred-mueller',
		repo: 'ShowDesktop',
	},
	urls: [
		'https://github.com/manfred-mueller/ShowDesktop/releases/download/{github.rawTag}/ShowDesktop-Setup-{version}.exe',
	],
});
