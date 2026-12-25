export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aredden',
		repo: 'electron-G14Control',
	},
	urls: [
		'https://github.com/aredden/electron-G14Control/releases/download/{github.rawTag}/G14ControlV2-Setup-{version}.exe',
	],
});
