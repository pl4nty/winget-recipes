export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bingjuu',
		repo: 'anonGameTools',
	},
	urls: [
		'https://github.com/bingjuu/anonGameTools/releases/download/v{version}/anonGameTools-Setup-{version}.exe',
	],
});
