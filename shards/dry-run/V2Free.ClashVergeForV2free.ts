export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fqfqgo',
		repo: 'clash-verge-rev',
	},
	urls: [
		'https://github.com/fqfqgo/clash-verge-rev/releases/download/v{version}/Clash.Verge_{version}_x64-setup.exe',
		'https://github.com/fqfqgo/clash-verge-rev/releases/download/v{version}/Clash.Verge_{version}_arm64-setup.exe',
	],
});
