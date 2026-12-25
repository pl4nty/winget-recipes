export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zypherison',
		repo: 'JOR',
	},
	urls: [
		'https://github.com/zypherison/JOR/releases/download/{github.rawTag}/JOR_{version}_x64-setup.exe',
		'https://github.com/zypherison/JOR/releases/download/{github.rawTag}/JOR_{version}_x64_en-US.msi',
	],
});
