export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'token2',
		repo: 'fido2-manage.cpp',
		method: 'api-sort',
		assetRegex: /^FIDO2\.1.?Manager.*\.zip$/i,
	},
});
