export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pocketbase',
		repo: 'pocketbase',
	},
	urls: [
		'https://github.com/pocketbase/pocketbase/releases/download/v{version}/pocketbase_{version}_windows_amd64.zip',
		'https://github.com/pocketbase/pocketbase/releases/download/v{version}/pocketbase_{version}_windows_arm64.zip',
	],
});
