export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xanderfrangos',
		repo: 'twinkle-tray',
	},
	urls: [
		'https://github.com/xanderfrangos/twinkle-tray/releases/download/v{version}/Twinkle.Tray.v{version}.exe',
	],
});
