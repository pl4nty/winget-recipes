export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'samuel-lucas6',
		repo: 'Kryptor',
	},
	urls: [
		'https://github.com/samuel-lucas6/Kryptor/releases/download/{github.rawTag}/kryptor-windows-x64.zip',
	],
});
