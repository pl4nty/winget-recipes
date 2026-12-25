export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qup1010',
		repo: 'FilePilot',
	},
	urls: [
		'https://github.com/qup1010/FilePilot/releases/download/v{version}/FilePilot_{version}_x64-setup.exe',
		'https://github.com/qup1010/FilePilot/releases/download/v{version}/FilePilot_{version}_x64_en-US.msi',
	],
});
