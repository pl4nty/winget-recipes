export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fleames',
		repo: 'voidpaste-cli',
	},
	urls: [
		'https://github.com/fleames/voidpaste-cli/releases/download/v{version}/voidpaste_v{version}_windows_amd64.zip',
		'https://github.com/fleames/voidpaste-cli/releases/download/v{version}/voidpaste_v{version}_windows_arm64.zip',
	],
});
