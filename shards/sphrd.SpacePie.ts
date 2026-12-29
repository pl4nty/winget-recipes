export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sphrd',
		repo: 'SpacePie',
	},
	urls: [
		'https://github.com/sphrd/SpacePie/releases/download/v{version}/SpacePie.exe',
	],
});
