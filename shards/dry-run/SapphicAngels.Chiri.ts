export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chiriapp',
		repo: 'chiri',
		tagRegex: /^app-v/,
	},
	urls: [
		'https://github.com/chiriapp/chiri/releases/download/{github.rawTag}/Chiri_{version}_x64-setup.exe',
		'https://github.com/chiriapp/chiri/releases/download/{github.rawTag}/Chiri_{version}_x64_en-US.msi',
		'https://github.com/chiriapp/chiri/releases/download/{github.rawTag}/Chiri_{version}_arm64-setup.exe',
		'https://github.com/chiriapp/chiri/releases/download/{github.rawTag}/Chiri_{version}_arm64_en-US.msi',
	],
});
