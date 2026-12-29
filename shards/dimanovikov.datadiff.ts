export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dimanovikov',
		repo: 'datadiff',
	},
	urls: [
		'https://github.com/dimanovikov/datadiff/releases/download/v{version}/datadiff-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
