export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'louiss0',
		repo: 'agent_resource',
	},
	urls: [
		'https://github.com/louiss0/agent_resource/releases/download/v{version}/agent_resource_{version}_windows_amd64.zip',
	],
});
