export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'libnyanpasu',
		repo: 'clash-nyanpasu',
	},
	urls: [
		'https://github.com/libnyanpasu/clash-nyanpasu/releases/download/{github.rawTag}/Clash.Nyanpasu_{version}_x64-setup.exe',
		'https://github.com/libnyanpasu/clash-nyanpasu/releases/download/{github.rawTag}/Clash.Nyanpasu_{version}_arm64-setup.exe',
	],
});
