export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'srdjankotarlic',
		repo: 'protimer',
	},
	urls: [
		'https://github.com/srdjankotarlic/protimer/releases/download/v{version}/ProTimer-Setup-{version}.exe',
	],
});
