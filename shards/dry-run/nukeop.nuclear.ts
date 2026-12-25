export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nukeop',
		repo: 'nuclear',
		tagRegex: /^player@/,
	},
	urls: [
		'https://github.com/nukeop/nuclear/releases/download/{github.rawTag}/Nuclear_{version}_x64-setup.exe',
		'https://github.com/nukeop/nuclear/releases/download/{github.rawTag}/Nuclear_{version}_x64_en-US.msi',
	],
});
