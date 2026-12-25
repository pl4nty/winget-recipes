export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jwhazy',
		repo: 'instigator',
	},
	urls: [
		'https://github.com/jwhazy/instigator/releases/download/{github.rawTag}/InstigatorSetup-{version}.exe',
	],
});
