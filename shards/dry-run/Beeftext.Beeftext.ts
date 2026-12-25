export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xmichelo',
		repo: 'Beeftext',
	},
	urls: [
		'https://github.com/xmichelo/Beeftext/releases/download/v{version}/Beeftext-{version}-Installer.exe',
	],
});
