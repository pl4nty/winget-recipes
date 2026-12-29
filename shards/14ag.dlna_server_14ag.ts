export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '14ag',
		repo: 'dlna-server',
	},
	urls: [
		'https://github.com/14ag/dlna-server/releases/download/v{version}/dlna-server-{version}-windows-Win32.zip',
	],
});
