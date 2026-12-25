export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sputt',
		repo: 'wabbitemu',
	},
	urls: ['https://github.com/sputt/wabbitemu/releases/download/{github.rawTag}/Wabbitemu.exe'],
});
