export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hetznercloud',
		repo: 'cli',
	},
	urls: [
		'https://github.com/hetznercloud/cli/releases/download/{github.rawTag}/hcloud-windows-386.zip',
		'https://github.com/hetznercloud/cli/releases/download/{github.rawTag}/hcloud-windows-amd64.zip',
		'https://github.com/hetznercloud/cli/releases/download/{github.rawTag}/hcloud-windows-arm64.zip',
	],
});
