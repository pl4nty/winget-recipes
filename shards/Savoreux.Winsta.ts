export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'savoreux',
		repo: 'winsta',
	},
	urls: [
		'https://github.com/savoreux/winsta/releases/download/v{version}/Winsta_{version}_x64_en-US.msi',
	],
});
