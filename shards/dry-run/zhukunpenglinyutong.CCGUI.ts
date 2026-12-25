export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zhukunpenglinyutong',
		repo: 'desktop-cc-gui',
	},
	urls: [
		'https://github.com/zhukunpenglinyutong/desktop-cc-gui/releases/download/v{version}/CC.GUI_{version}_x64-setup.exe',
	],
});
