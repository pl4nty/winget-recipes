export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jlifeng',
		repo: 'JobPilot',
	},
	urls: [
		'https://github.com/jlifeng/JobPilot/releases/download/v{version}/JobPilot_{version}_x64-setup.exe',
		'https://github.com/jlifeng/JobPilot/releases/download/v{version}/JobPilot_{version}_x64_en-US.msi',
	],
});
