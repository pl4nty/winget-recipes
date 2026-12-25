export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tzap-org',
		repo: 'zmanager',
	},
	urls: [
		'https://github.com/tzap-org/zmanager/releases/download/v{version}/zm-x86_64-pc-windows-msvc.zip',
		'https://github.com/tzap-org/zmanager/releases/download/v{version}/zm-aarch64-pc-windows-msvc.zip',
	],
});
