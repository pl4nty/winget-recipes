export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sashaOM231190',
		repo: 'IMDSCore',
		method: 'api-list',
		tagRegex: /^Beta-v(?=.*_Windows$)/,
		assetRegex: /^IMDSCore-Win_v.+\.zip$/i,
	},
	version: '{version|_Windows|}',
});
