export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CobaltFusion',
		repo: 'DebugViewPP',
	},
	urls: [
		'https://github.com/CobaltFusion/DebugViewPP/releases/download/{github.rawTag}/Debugviewpp.exe',
	],
});
