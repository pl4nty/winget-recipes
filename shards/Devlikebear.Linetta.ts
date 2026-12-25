export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'devlikebear',
		repo: 'linetta',
	},
	urls: [
		'https://github.com/devlikebear/linetta/releases/download/{github.rawTag}/Linetta_{version}_x64-setup.exe',
		'https://github.com/devlikebear/linetta/releases/download/{github.rawTag}/Linetta_{version}_x64_en-US.msi',
	],
});
