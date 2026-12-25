export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Romanitho',
		repo: 'Winget-AutoUpdate',
	},
	urls: ['https://github.com/Romanitho/Winget-AutoUpdate/releases/download/v{version}/WAU.msi'],
});
