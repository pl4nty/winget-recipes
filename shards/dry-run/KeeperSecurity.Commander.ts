export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Keeper-Security',
		repo: 'Commander',
	},
	urls: [
		'https://github.com/Keeper-Security/Commander/releases/download/v{version}/keeper-commander-windows-v{version}.exe',
	],
});
