export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Dais-Project',
		repo: 'Dais',
		tagRegex: /^app-v/,
	},
	urls: [
		'https://github.com/Dais-Project/Dais/releases/download/{github.rawTag}/Dais_{version}_x64-setup.exe',
		'https://github.com/Dais-Project/Dais/releases/download/{github.rawTag}/Dais_{version}_x64_en-US.msi',
	],
});
