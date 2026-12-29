export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'richie-rich90454',
		repo: 'agent-db-doctor',
	},
	urls: [
		'https://github.com/richie-rich90454/agent-db-doctor/releases/download/v{version}/agent-db-doctor-{version}-windows-x86_64.zip',
	],
});
