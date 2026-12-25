export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'piraeusdatastore',
		repo: 'kubectl-linstor',
	},
	urls: [
		'https://github.com/piraeusdatastore/kubectl-linstor/releases/download/{github.rawTag}/kubectl-linstor_{github.rawTag}_windows_amd64.zip',
		'https://github.com/piraeusdatastore/kubectl-linstor/releases/download/{github.rawTag}/kubectl-linstor_{github.rawTag}_windows_arm64.zip',
	],
});
