export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chinmaykrishnroy',
		repo: 'cxt',
	},
	urls: [
		'https://github.com/chinmaykrishnroy/cxt/releases/download/v{version}/cxt-x86_64-pc-windows-msvc.exe',
		'https://github.com/chinmaykrishnroy/cxt/releases/download/v{version}/cxt-aarch64-pc-windows-msvc.exe',
	],
});
