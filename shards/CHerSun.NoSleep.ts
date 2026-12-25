export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CHerSun',
		repo: 'NoSleep',
	},
	urls: ['https://github.com/CHerSun/NoSleep/releases/download/{version}/NoSleep.exe'],
});
