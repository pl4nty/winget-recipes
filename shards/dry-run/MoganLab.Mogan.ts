export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MoganLab',
		repo: 'mogan',
	},
	urls: [
		'https://github.com/MoganLab/mogan/releases/download/v{version}/MoganSTEM-v{version}-64bit-installer.exe',
	],
});
