export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Habeeb-Rahman-CA',
		repo: 'bilet',
		method: 'api-list',
		tagRegex: /^bilet-v/,
	},
	urls: [
		'https://github.com/Habeeb-Rahman-CA/bilet/releases/download/{github.rawTag}/bilet_{version}_x64-setup.exe',
		'https://github.com/Habeeb-Rahman-CA/bilet/releases/download/{github.rawTag}/bilet_{version}_x64_en-US.msi',
	],
});
