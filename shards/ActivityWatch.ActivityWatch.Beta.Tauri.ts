export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ActivityWatch',
		repo: 'activitywatch',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+\.\d+\.\d+(?:a|b|rc)\d+$)/,
		assetRegex: /^activitywatch-tauri-v.+-windows-x86_64-setup\.exe$/i,
		perPage: 100,
	},
});
