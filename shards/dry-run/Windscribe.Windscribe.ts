export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Windscribe',
		repo: 'Desktop-App',
	},
	urls: [
		'https://github.com/Windscribe/Desktop-App/releases/download/v{version}/Windscribe_{version}_amd64.exe',
		'https://github.com/Windscribe/Desktop-App/releases/download/v{version}/Windscribe_{version}_arm64.exe',
	],
});
