export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'we-data-ch',
		repo: 'typr',
	},
	urls: [
		'https://github.com/we-data-ch/typr/releases/download/v{version}/typr-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/we-data-ch/typr/releases/download/v{version}/typr-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
