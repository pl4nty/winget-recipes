export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kethsar',
		repo: 'ytarchive',
	},
	urls: [
		'https://github.com/Kethsar/ytarchive/releases/download/{github.rawTag}/ytarchive_windows_amd64.zip',
	],
});
