export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ben-burwood',
		repo: 'anybucket',
		method: 'api-sort',
		assetRegex:
			/^(?:AnyBucket_\d+\.\d+\.\d+_x64\-setup\.exe|AnyBucket_\d+\.\d+\.\d+_x64_en\-US\.msi)$/i,
	},
});
