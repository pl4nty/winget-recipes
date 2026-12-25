export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'silo-code',
		repo: 'silo',
		tagRegex: /^silo-v/,
	},
	urls: [
		'https://github.com/silo-code/silo/releases/download/{github.rawTag}/Silo_{version}_x64-setup.exe',
		'https://github.com/silo-code/silo/releases/download/{github.rawTag}/Silo_{version}_x64_en-US.msi',
	],
});
