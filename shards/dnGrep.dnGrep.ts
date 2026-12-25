export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dnGrep',
		repo: 'dnGrep',
		method: 'api-list',
		assetRegex: /^dnGREP\.\d+(?:\.\d+)+\.(?:x86|x64|ARM64)\.msi$/i,
	},
});
