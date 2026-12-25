export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'keif888',
		repo: 'SSISMHash',
	},
	urls: [
		'https://github.com/keif888/SSISMHash/releases/download/{github.rawTag}/MultipleHashInstallerx64.msi',
		'https://github.com/keif888/SSISMHash/releases/download/{github.rawTag}/MultipleHashInstallerx32.msi',
	],
});
