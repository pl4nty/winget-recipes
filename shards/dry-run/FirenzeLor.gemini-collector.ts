export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FirenzeLor',
		repo: 'gemini-collector',
	},
	urls: [
		'https://github.com/FirenzeLor/gemini-collector/releases/download/v{version}/gemini-collector_{version}_x64-setup.exe',
	],
});
