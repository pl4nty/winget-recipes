export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'YagoLagrottiBracco',
		repo: 'envrune',
	},
	urls: [
		'https://github.com/YagoLagrottiBracco/envrune/releases/download/v{version}/envrune_{version}_windows_setup.exe',
	],
});
