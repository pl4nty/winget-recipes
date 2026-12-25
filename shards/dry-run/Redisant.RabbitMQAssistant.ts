export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'rabbitmq-assistant-release',
	},
	urls: [
		'https://github.com/chenjing1294/rabbitmq-assistant-release/releases/download/v{version}/RMQA-{version}-windows.zip',
	],
});
