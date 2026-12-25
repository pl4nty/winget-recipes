export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kyverno',
		repo: 'kyverno',
	},
	urls: [
		'https://github.com/kyverno/kyverno/releases/download/v{version}/kyverno-cli_v{version}_windows_x86_64.zip',
		'https://github.com/kyverno/kyverno/releases/download/v{version}/kyverno-cli_v{version}_windows_arm64.zip',
	],
});
