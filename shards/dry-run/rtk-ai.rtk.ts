export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rtk-ai',
		repo: 'rtk',
	},
	urls: [
		'https://github.com/rtk-ai/rtk/releases/download/{github.rawTag}/rtk-x86_64-pc-windows-msvc.zip',
	],
});
