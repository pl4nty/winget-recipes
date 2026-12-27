export default defineShard({
	strategy: 'yaml',
	yaml: {
		url: 'https://release.proxykit.net/stable/latest/latest.yml',
		path: 'version',
	},
	urls: [
		'https://release.proxykit.net/v{version}/cli/windows-amd64/proxykit-cli-{version}-windows-amd64.zip',
		'https://release.proxykit.net/v{version}/cli/windows-arm64/proxykit-cli-{version}-windows-arm64.zip',
	],
});
