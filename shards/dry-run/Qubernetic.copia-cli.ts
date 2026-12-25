export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qubernetic',
		repo: 'copia-cli',
	},
	urls: [
		'https://github.com/qubernetic/copia-cli/releases/download/v{version}/copia-cli_{version}_windows_386.zip',
		'https://github.com/qubernetic/copia-cli/releases/download/v{version}/copia-cli_{version}_windows_amd64.zip',
		'https://github.com/qubernetic/copia-cli/releases/download/v{version}/copia-cli_{version}_windows_arm64.zip',
	],
});
