export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gna1280072',
		repo: 'LeePanel',
	},
	urls: [
		'https://github.com/gna1280072/LeePanel/releases/download/v{version}/LeePanel_{version}_x64-setup.exe',
		'https://github.com/gna1280072/LeePanel/releases/download/v{version}/LeePanel_{version}_x64_en-US.msi',
	],
});
