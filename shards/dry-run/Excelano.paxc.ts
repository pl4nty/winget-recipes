export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'excelano',
		repo: 'paxc',
	},
	urls: [
		'https://github.com/excelano/paxc/releases/download/v{version}/paxc-x86_64-pc-windows-msvc.zip',
	],
});
