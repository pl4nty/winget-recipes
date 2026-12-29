export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'esteemworks',
		repo: 'StartQueue',
	},
	urls: [
		'https://github.com/esteemworks/StartQueue/releases/download/v{version}/StartQueue-Setup-{version}.exe',
	],
});
