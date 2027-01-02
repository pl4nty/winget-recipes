export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vertolabsdev',
		repo: 'deskmagic-releases',
	},
	urls: [
		'https://github.com/vertolabsdev/deskmagic-releases/releases/download/v{version}/DeskMagic-Setup.exe',
	],
});
