export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenHV',
		repo: 'OpenHV',
	},
	urls: [
		'https://github.com/OpenHV/OpenHV/releases/download/{version}/OpenHV-{version}-x64.exe',
		'https://github.com/OpenHV/OpenHV/releases/download/{version}/OpenHV-{version}-x86.exe',
	],
});
