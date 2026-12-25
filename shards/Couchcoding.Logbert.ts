export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'couchcoding',
		repo: 'Logbert',
	},
	urls: [
		'https://github.com/couchcoding/Logbert/releases/download/{github.rawTag}/Logbert.{version}.-.Setup.-.x86.msi',
		'https://github.com/couchcoding/Logbert/releases/download/{github.rawTag}/Logbert.{version}.-.Setup.-.x64.msi',
	],
});
