export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Halfblood-Prince',
		repo: 'trustcheck',
		method: 'api-sort',
		assetRegex: /^(?:trustcheck\-\d+\.\d+\.\d+\-windows\-x86_64\.exe)$/i,
	},
});
