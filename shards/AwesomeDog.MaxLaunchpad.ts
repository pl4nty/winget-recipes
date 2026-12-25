export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AwesomeDog',
		repo: 'maxlaunchpad',
	},
	urls: [
		'https://github.com/AwesomeDog/maxlaunchpad/releases/download/{github.rawTag}/MaxLaunchpad-{version}.Setup.exe',
	],
});
