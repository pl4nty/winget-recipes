export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ymir-emu',
		repo: 'Ymir',
	},
	urls: [
		'https://github.com/ymir-emu/Ymir/releases/download/v{version}/ymir-windows-x86_64-SSE2-v{version}.zip',
		'https://github.com/ymir-emu/Ymir/releases/download/v{version}/ymir-windows-ARM64-v{version}.zip',
	],
});
