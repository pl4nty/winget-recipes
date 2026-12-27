export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hiddify',
		repo: 'hiddify-app',
	},
	urls: [
		'https://github.com/hiddify/hiddify-app/releases/download/v{version}/Hiddify-Windows-Setup-x64.exe',
	],
});
