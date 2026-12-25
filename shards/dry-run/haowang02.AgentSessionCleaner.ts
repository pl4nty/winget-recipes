export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'haowang02',
		repo: 'agent-session-cleaner',
	},
	urls: [
		'https://github.com/haowang02/agent-session-cleaner/releases/download/v{version}/agent-session-cleaner-windows-x86_64.zip',
	],
});
