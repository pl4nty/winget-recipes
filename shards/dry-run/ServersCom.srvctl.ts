export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'serverscom',
		repo: 'srvctl',
	},
	urls: [
		'https://github.com/serverscom/srvctl/releases/download/v{version}/srvctl_{version}_windows_amd64.zip',
		'https://github.com/serverscom/srvctl/releases/download/v{version}/srvctl_{version}_windows_arm64.zip',
	],
});
