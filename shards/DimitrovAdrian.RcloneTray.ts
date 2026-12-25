export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dimitrov-adrian',
		repo: 'RcloneTray',
	},
	urls: [
		'https://github.com/dimitrov-adrian/RcloneTray/releases/download/{github.rawTag}/rclonetray-setup-{version}.exe',
	],
});
