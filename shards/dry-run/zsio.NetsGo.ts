export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zsio',
		repo: 'netsgo',
		method: 'api-sort',
		perPage: 100,
		assetRegex: /_windows_x64(-setup\.exe|_en-US\.msi)$/i,
		kind: 'all',
	},
});
