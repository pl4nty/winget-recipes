export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mattermost-community',
		repo: 'focalboard',
		method: 'api-sort',
		assetRegex: /win.*\.zip$/i,
		perPage: 100,
	},
});
