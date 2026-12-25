export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hencter',
		repo: 'tongtop-store',
	},
	urls: [
		'https://github.com/hencter/tongtop-store/releases/download/{github.rawTag}/tongtop-store_{version}_x64-setup.exe',
	],
});
