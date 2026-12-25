export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'janpereira-dev',
		repo: 'quantum_log',
		method: 'api-sort',
	},
	urls: [
		'https://github.com/janpereira-dev/quantum_log/releases/download/{github.rawTag}/qlog_{version}_windows_amd64.zip',
		'https://github.com/janpereira-dev/quantum_log/releases/download/{github.rawTag}/qlog_{version}_windows_arm64.zip',
	],
});
