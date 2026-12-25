export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'seerge',
		repo: 'g-helper',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: ['https://github.com/seerge/g-helper/releases/download/v{version}/GHelper.zip'],
});
