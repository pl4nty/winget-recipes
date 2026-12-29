export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lacework',
		repo: 'go-sdk',
	},
	urls: [
		'https://github.com/lacework/go-sdk/releases/download/v{version}/lacework-cli-windows-386.exe.zip',
		'https://github.com/lacework/go-sdk/releases/download/v{version}/lacework-cli-windows-amd64.exe.zip',
	],
});
