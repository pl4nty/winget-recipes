export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openwong2kim',
		repo: 'wsnap',
	},
	urls: ['https://github.com/openwong2kim/wsnap/releases/download/v{version}/wsnap.exe'],
});
