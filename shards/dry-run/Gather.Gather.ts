export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gathertown',
		repo: 'gather-town-desktop-releases',
	},
	urls: [
		'https://github.com/gathertown/gather-town-desktop-releases/releases/download/v{version}/Gather-{version}-Setup.exe',
	],
});
