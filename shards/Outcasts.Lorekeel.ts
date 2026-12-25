export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'betyourluck',
		repo: 'Lorekeel',
	},
	urls: [
		'https://github.com/betyourluck/Lorekeel/releases/download/v{version}/Lorekeel_{version}_x64_en-US.msi',
		'https://github.com/betyourluck/Lorekeel/releases/download/v{version}/Lorekeel_{version}_x64-setup.exe',
	],
});
