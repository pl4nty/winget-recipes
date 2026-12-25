export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'badluma',
		repo: 'Comprobot',
	},
	urls: ['https://github.com/badluma/Comprobot/releases/download/v{version}/comprobot.exe'],
});
