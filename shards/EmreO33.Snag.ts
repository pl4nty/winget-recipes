export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EmreO33',
		repo: 'snag',
	},
	urls: [
		'https://github.com/EmreO33/snag/releases/download/v{version}/Snag-{version}-windows-setup.exe',
	],
});
