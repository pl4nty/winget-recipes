export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wfrog',
		repo: 'wfrog',
		method: 'api-list',
		tagRegex: /^wfrog-/,
		assetRegex: /^wfrog_\d+(?:\.\d+)+-svn-\d+_win32\.zip$/i,
	},
});
