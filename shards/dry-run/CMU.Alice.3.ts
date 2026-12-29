export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TheAliceProject',
		repo: 'alice3',
		method: 'api-sort',
		tagRegex: /^v?(?=3\.)/,
		perPage: 100,
		assetRegex: /^(?:alice\d+(?:[._]\d+)*_windows-x64_installer_\d+(?:[._]\d+)*\+build\d+(?:[._]\d+)*\.exe|alice\d+(?:[._]\d+)*_windows-x64_bundle_\d+(?:[._]\d+)*\+build\d+(?:[._]\d+)*\.zip)$/i,
	},
});
