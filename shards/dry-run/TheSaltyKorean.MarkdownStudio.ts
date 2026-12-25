export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TheSaltyKorean',
		repo: 'md',
	},
	urls: [
		'https://github.com/TheSaltyKorean/md/releases/download/v{version}/markdown-studio-windows-x64.msi',
	],
});
