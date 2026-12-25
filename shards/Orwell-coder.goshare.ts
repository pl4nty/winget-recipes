export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Orwell-coder',
		repo: 'goshare',
	},
	urls: ['https://github.com/Orwell-coder/goshare/releases/download/v{version}/goshare.exe'],
});
