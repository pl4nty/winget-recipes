export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openwong2kim',
		repo: 'wmux',
	},
	urls: [
		'https://github.com/openwong2kim/wmux/releases/download/v{version}/wmux-{version}.Setup.exe',
	],
});
