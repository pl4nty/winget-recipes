export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sunbeam60',
		repo: 'pathed-go',
	},
	urls: [
		'https://github.com/sunbeam60/pathed-go/releases/download/v{version}/pathed_{version}_windows_amd64.zip',
		'https://github.com/sunbeam60/pathed-go/releases/download/v{version}/pathed_{version}_windows_arm64.zip',
	],
});
