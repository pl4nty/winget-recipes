export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ipfs',
		repo: 'ipfs-desktop',
	},
	urls: [
		'https://github.com/ipfs/ipfs-desktop/releases/download/v{version}/ipfs-desktop-setup-{version}-win-x64.exe',
	],
});
