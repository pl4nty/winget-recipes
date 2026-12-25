export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'containers',
		repo: 'podman-tui',
	},
	urls: [
		'https://github.com/containers/podman-tui/releases/download/v{version}/podman-tui-release-windows_amd64.zip',
	],
});
