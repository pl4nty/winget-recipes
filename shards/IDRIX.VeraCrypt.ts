export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'veracrypt',
		repo: 'VeraCrypt',
		tagRegex: /^VeraCrypt_/,
	},
	urls: [
		'https://github.com/veracrypt/VeraCrypt/releases/download/{github.rawTag}/VeraCrypt_Setup_x64_{version}.msi',
	],
});
