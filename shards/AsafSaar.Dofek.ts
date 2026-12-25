export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AsafSaar',
		repo: 'dofek',
	},
	urls: [
		'https://github.com/AsafSaar/dofek/releases/download/{github.rawTag}/Dofek_{version}_x64_en-US.msi',
		'https://github.com/AsafSaar/dofek/releases/download/{github.rawTag}/Dofek_{version}_x64-setup.exe',
	],
});
