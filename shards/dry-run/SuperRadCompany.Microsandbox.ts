export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'superradcompany',
		repo: 'microsandbox',
	},
	urls: [
		'https://github.com/superradcompany/microsandbox/releases/download/v{version}/microsandbox-windows-x86_64.zip',
		'https://github.com/superradcompany/microsandbox/releases/download/v{version}/microsandbox-windows-aarch64.zip',
	],
});
