export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'inkle',
		repo: 'inky',
	},
	urls: ['https://github.com/inkle/inky/releases/download/{version}/Inky_windows_64.zip'],
});
