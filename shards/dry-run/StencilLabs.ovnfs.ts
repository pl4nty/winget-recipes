export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stencil-hq',
		repo: 'ovnfs',
	},
	urls: [
		'https://github.com/stencil-hq/ovnfs/releases/download/v{version}/ovnfs_{version}_windows_amd64.zip',
		'https://github.com/stencil-hq/ovnfs/releases/download/v{version}/ovnfs_{version}_windows_arm64.zip',
	],
});
