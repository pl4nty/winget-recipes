export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'opentofu',
		repo: 'opentofu',
		method: 'api-list',
		kind: 'prerelease',
		tagRegex: /^v(?=\d+(?:\.\d+)+-rc\d+$)/,
	},
	urls: [
		'https://github.com/opentofu/opentofu/releases/download/{github.rawTag}/tofu_{version}_windows_386.zip',
		'https://github.com/opentofu/opentofu/releases/download/{github.rawTag}/tofu_{version}_windows_amd64.zip',
	],
});
