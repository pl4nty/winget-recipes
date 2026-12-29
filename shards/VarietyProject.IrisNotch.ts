export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mark9712Seto',
		repo: 'IrisNotch',
	},
	urls: [
		'https://github.com/Mark9712Seto/IrisNotch/releases/download/v{version}/Iris.Notch_{version}_x64-setup.exe',
	],
});
