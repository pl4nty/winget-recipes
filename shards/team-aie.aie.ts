export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'team-aie',
		repo: 'app',
	},
	urls: [
		'https://github.com/team-aie/app/releases/download/{github.rawTag}/aie-setup-{version}.exe',
	],
});
