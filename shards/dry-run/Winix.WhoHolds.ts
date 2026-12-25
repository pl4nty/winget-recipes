export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Yortw',
		repo: 'winix',
	},
	urls: ['https://github.com/Yortw/winix/releases/download/v{version}/whoholds-win-x64.zip'],
});
