export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'getsops',
		repo: 'sops',
	},
	urls: [
		'https://github.com/getsops/sops/releases/download/v{version}/sops-v{version}.amd64.exe',
		'https://github.com/getsops/sops/releases/download/v{version}/sops-v{version}.arm64.exe',
	],
});
