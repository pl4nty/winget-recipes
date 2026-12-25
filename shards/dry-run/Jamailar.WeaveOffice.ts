export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Jamailar',
		repo: 'Weave-Office',
	},
	urls: [
		'https://github.com/Jamailar/Weave-Office/releases/download/v{version}/WeaveOffice-{version}-windows-x64-setup.exe',
		'https://github.com/Jamailar/Weave-Office/releases/download/v{version}/WeaveOffice-{version}-windows-x86-setup.exe',
		'https://github.com/Jamailar/Weave-Office/releases/download/v{version}/WeaveOffice-{version}-windows-arm64-setup.exe',
	],
});
