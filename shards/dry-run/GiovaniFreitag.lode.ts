export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'giovani-freitag',
		repo: 'lode',
	},
	urls: [
		'https://github.com/giovani-freitag/lode/releases/download/v{version}/lode-x86_64-pc-windows-msvc.msi',
	],
});
