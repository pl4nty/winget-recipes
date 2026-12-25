export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '3899',
		repo: 'ncmm',
	},
	urls: [
		'https://github.com/3899/ncmm/releases/download/v{version}/ncmm_Windows_x86_64.zip',
		'https://github.com/3899/ncmm/releases/download/v{version}/ncmm_Windows_arm64.zip',
	],
});
