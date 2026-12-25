export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'seerge',
		repo: 'g-helper',
	},
	urls: ['https://github.com/seerge/g-helper/releases/download/v{version}/GHelper.exe'],
});
