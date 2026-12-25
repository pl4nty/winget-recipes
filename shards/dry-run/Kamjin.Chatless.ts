export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kamjin3086',
		repo: 'chatless',
	},
	urls: [
		'https://github.com/kamjin3086/chatless/releases/download/v{version}/Chatless_{version}_x64-setup.exe',
		'https://github.com/kamjin3086/chatless/releases/download/v{version}/Chatless_{version}_x64_en-US.msi',
	],
});
