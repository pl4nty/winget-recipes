export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tenequm',
		repo: 'pond',
	},
	urls: [
		'https://github.com/tenequm/pond/releases/download/v{version}/pond-x86_64-pc-windows-msvc.zip',
	],
});
