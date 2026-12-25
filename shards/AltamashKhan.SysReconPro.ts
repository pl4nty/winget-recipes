export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'altamashk0424-ai',
		repo: 'SysRecon-Pro',
	},
	urls: [
		'https://github.com/altamashk0424-ai/SysRecon-Pro/releases/download/{github.rawTag}/SysReconPro_v{version}_Setup.exe',
	],
});
