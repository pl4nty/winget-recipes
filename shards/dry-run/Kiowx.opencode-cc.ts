export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kiowx',
		repo: 'opencode-cc',
	},
	urls: [
		'https://github.com/Kiowx/opencode-cc/releases/download/v{version}/opencode-cc_v{version}_windows_amd64.zip',
		'https://github.com/Kiowx/opencode-cc/releases/download/v{version}/opencode-cc_v{version}_windows_arm64.zip',
	],
});
