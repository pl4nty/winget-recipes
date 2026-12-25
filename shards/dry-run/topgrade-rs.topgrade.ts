export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'topgrade-rs',
		repo: 'topgrade',
	},
	urls: [
		'https://github.com/topgrade-rs/topgrade/releases/download/v{version}/topgrade-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
