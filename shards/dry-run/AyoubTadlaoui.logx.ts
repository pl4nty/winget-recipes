export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AyoubTadlaoui',
		repo: 'GoLogX',
	},
	urls: [
		'https://github.com/AyoubTadlaoui/GoLogX/releases/download/v{version}/GoLogX_{version}_windows_arm64.zip',
		'https://github.com/AyoubTadlaoui/GoLogX/releases/download/v{version}/GoLogX_{version}_windows_x86_64.zip',
	],
});
