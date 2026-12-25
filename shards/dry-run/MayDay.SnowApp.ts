export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MayDay-wpf',
		repo: 'snow-app',
	},
	urls: [
		'https://github.com/MayDay-wpf/snow-app/releases/download/v{version}/Snow-App-Setup-{version}.exe',
	],
});
