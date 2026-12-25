export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mak448a',
		repo: 'Qtcord',
	},
	urls: ['https://github.com/mak448a/Qtcord/releases/download/v{version}/Qtcord-Windows.zip'],
});
