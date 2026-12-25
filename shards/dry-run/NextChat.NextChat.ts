export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ChatGPTNextWeb',
		repo: 'NextChat',
		method: 'api-sort',
		assetRegex: /_x64(-setup\.exe|_en-US\.msi)$/i,
	},
});
