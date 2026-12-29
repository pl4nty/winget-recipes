export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KingDasWinx',
		repo: 'Dexo',
	},
	urls: [
		'https://github.com/KingDasWinx/Dexo/releases/download/v{version}/dexo-x86_64-pc-windows-msvc.zip',
	],
});
