export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fwupd',
		repo: 'fwupd',
		method: 'api-sort',
		perPage: 100,
		assetRegex: /^fwupd-.*-setup-x86_64\.msi$/i,
	},
});
