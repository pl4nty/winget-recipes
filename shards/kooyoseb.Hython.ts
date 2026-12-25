export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kooyoseb',
		repo: 'hython',
		method: 'api-sort',
		assetRegex: /^Hython\-\d+\.\d+\.\d+\-x64\.msi$/i,
	},
});
