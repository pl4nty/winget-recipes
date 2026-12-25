export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'podman-container-tools',
		repo: 'podman',
	},
	urls: [
		'https://github.com/podman-container-tools/podman/releases/download/v{version}/podman-installer-windows-amd64.msi',
		'https://github.com/podman-container-tools/podman/releases/download/v{version}/podman-installer-windows-arm64.msi',
	],
});
