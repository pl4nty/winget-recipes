export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pyrefly-org',
		repo: 'pyrefly',
	},
	urls: [
		'https://github.com/pyrefly-org/pyrefly/releases/download/{version}/pyrefly-windows-x86_64.zip',
		'https://github.com/pyrefly-org/pyrefly/releases/download/{version}/pyrefly-windows-arm64.zip',
	],
});
