export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mobsya',
		repo: 'aseba',
	},
	urls: [
		'https://github.com/Mobsya/aseba/releases/download/{version}/ThymioSuite-{version}-win32.exe',
		'https://github.com/Mobsya/aseba/releases/download/{version}/ThymioSuite-{version}-win64.exe',
	],
});
