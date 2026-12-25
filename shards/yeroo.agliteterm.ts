export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yeroo',
		repo: 'agliteterm',
	},
	urls: [
		'https://github.com/yeroo/agliteterm/releases/download/v{version}/agliteterm-setup-{version}.exe',
	],
});
