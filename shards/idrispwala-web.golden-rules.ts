export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'idrispwala-web',
		repo: 'golden-rules',
	},
	urls: [
		'https://github.com/idrispwala-web/golden-rules/releases/download/v{version}/golden-rules_{version}_windows_arm64.zip',
		'https://github.com/idrispwala-web/golden-rules/releases/download/v{version}/golden-rules_{version}_windows_amd64.zip',
	],
});
