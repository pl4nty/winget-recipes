export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'H-M-H',
		repo: 'Weylus',
	},
	urls: ['https://github.com/H-M-H/Weylus/releases/download/v{version}/Windows.zip'],
});
