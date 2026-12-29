export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Stiven-Gjekaj',
		repo: 'AllTheTools',
	},
	urls: [
		'https://github.com/Stiven-Gjekaj/AllTheTools/releases/download/v{version}/att-{version}-x86_64-pc-windows-msvc.exe',
		'https://github.com/Stiven-Gjekaj/AllTheTools/releases/download/v{version}/att-{version}-aarch64-pc-windows-msvc.exe',
	],
});
