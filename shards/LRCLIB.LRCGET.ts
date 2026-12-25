export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tranxuanthang',
		repo: 'lrcget',
	},
	urls: [
		'https://github.com/tranxuanthang/lrcget/releases/download/{github.rawTag}/LRCGET_{version}_x64-setup.exe',
		'https://github.com/tranxuanthang/lrcget/releases/download/{github.rawTag}/LRCGET_{version}_x64_en-US.msi',
	],
});
