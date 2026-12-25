export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Admin9961',
		repo: 'pypad_installer',
	},
	urls: [
		'https://github.com/Admin9961/pypad_installer/releases/download/v{version}/pypad_installer.exe',
	],
});
