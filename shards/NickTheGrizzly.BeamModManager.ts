export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NickTheGrizzly',
		repo: 'beam-mod-manager-releases',
	},
	urls: [
		'https://github.com/NickTheGrizzly/beam-mod-manager-releases/releases/download/{github.rawTag}/Beam-Mod-Manager-{version}-Setup.exe',
	],
});
