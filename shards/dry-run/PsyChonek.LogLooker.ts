export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PsyChonek',
		repo: 'LogLooker',
	},
	urls: [
		'https://github.com/PsyChonek/LogLooker/releases/download/{github.rawTag}/LogLooker_{version}_x64_en-US.msi',
		'https://github.com/PsyChonek/LogLooker/releases/download/{github.rawTag}/LogLooker_{version}_arm64_en-US.msi',
		'https://github.com/PsyChonek/LogLooker/releases/download/{github.rawTag}/LogLooker_{version}_x64-setup.exe',
		'https://github.com/PsyChonek/LogLooker/releases/download/{github.rawTag}/LogLooker_{version}_arm64-setup.exe',
	],
});
