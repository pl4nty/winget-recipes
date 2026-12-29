export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'postgresql-interfaces',
		repo: 'psqlodbc',
		method: 'api-list',
		tagRegex: /^REL-[\d_]+-mimalloc$/,
		perPage: 100,
		assetRegex: /^(?:psqlodbc-setup\.exe|psqlodbc_x64\.msi|psqlodbc_x86\.msi)$/i,
	},
});
