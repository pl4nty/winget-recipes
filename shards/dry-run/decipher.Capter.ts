export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'decipher3114',
		repo: 'Capter',
	},
	urls: [
		'https://github.com/decipher3114/Capter/releases/download/v{version}/capter_{version}_x64_en-US.msi',
	],
});
