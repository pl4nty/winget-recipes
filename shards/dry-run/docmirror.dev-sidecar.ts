export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'docmirror',
		repo: 'dev-sidecar',
	},
	urls: [
		'https://github.com/docmirror/dev-sidecar/releases/download/v{version}/DevSidecar-{version}-windows-ia32.exe',
		'https://github.com/docmirror/dev-sidecar/releases/download/v{version}/DevSidecar-{version}-windows-x86_64.exe',
		'https://github.com/docmirror/dev-sidecar/releases/download/v{version}/DevSidecar-{version}-windows-arm64.exe',
	],
});
