export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TheRealJesusTheHacker',
		repo: 'NitroCore',
	},
	urls: [
		'https://github.com/TheRealJesusTheHacker/NitroCore/releases/download/v{version}/NitroCoreOptimizer.exe',
	],
});
