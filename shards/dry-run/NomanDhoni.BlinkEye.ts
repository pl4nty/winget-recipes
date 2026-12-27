export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nomandhoni-cs',
		repo: 'blink-eye',
	},
	urls: [
		'https://github.com/nomandhoni-cs/blink-eye/releases/download/v{version}/Blink.Eye_{version}_x64-setup.exe',
		'https://github.com/nomandhoni-cs/blink-eye/releases/download/v{version}/Blink.Eye_{version}_x64_en-US.msi',
	],
});
