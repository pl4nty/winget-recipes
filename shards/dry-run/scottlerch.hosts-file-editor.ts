export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'scottlerch',
		repo: 'HostsFileEditor',
	},
	urls: [
		'https://github.com/scottlerch/HostsFileEditor/releases/download/v{version}/HostsFileEditor-{version}-x64.zip',
		'https://github.com/scottlerch/HostsFileEditor/releases/download/v{version}/HostsFileEditor-{version}-arm64.zip',
	],
});
