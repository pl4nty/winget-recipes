export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'madLinux7',
		repo: 'dstimer',
	},
	urls: ['https://github.com/madLinux7/dstimer/releases/download/v{version}/dstimer.exe'],
});
