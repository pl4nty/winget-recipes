export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'russmckendrick',
		repo: 'tokenuse',
	},
	urls: [
		'https://github.com/russmckendrick/tokenuse/releases/download/v{version}/tokenuse-desktop-windows-amd64.msi',
	],
});
