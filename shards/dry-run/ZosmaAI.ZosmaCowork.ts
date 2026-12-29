export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zosmaai',
		repo: 'zosma-cowork',
	},
	urls: [
		'https://github.com/zosmaai/zosma-cowork/releases/download/v{version}/zosma-cowork_{version}_x64_en-US.msi',
		'https://github.com/zosmaai/zosma-cowork/releases/download/v{version}/zosma-cowork_{version}_x64-setup.exe',
	],
});
