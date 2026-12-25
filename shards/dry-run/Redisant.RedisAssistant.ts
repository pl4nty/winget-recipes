export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'redis-assistant-release',
	},
	urls: [
		'https://github.com/chenjing1294/redis-assistant-release/releases/download/v{version}/RA-{version}-windows.zip',
	],
});
