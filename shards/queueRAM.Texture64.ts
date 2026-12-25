export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'queueRAM',
		repo: 'Texture64',
	},
	urls: [
		'https://github.com/queueRAM/Texture64/releases/download/v{version}/Texture64-v{version}.zip',
	],
});
