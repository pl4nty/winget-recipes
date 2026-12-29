export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'airiclenz',
		repo: 'capcom',
	},
	urls: [
		'https://github.com/airiclenz/capcom/releases/download/v{version}/capcom_{version}_windows_amd64.zip',
		'https://github.com/airiclenz/capcom/releases/download/v{version}/capcom_{version}_windows_arm64.zip',
	],
});
