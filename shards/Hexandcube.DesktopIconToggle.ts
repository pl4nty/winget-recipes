export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hexandcube',
		repo: 'DesktopIconToggle',
		tagRegex: /^\./,
	},
	urls: [
		'https://github.com/hexandcube/DesktopIconToggle/releases/download/{github.rawTag}/DesktopIconToggle-Setup.exe',
	],
});
