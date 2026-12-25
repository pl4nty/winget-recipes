export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '333-wg',
		repo: 'pi-wm',
	},
	urls: [
		'https://github.com/333-wg/pi-wm/releases/download/v{version}/Pi-Wm-{version}-Setup-x64.exe',
	],
});
