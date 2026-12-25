export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'roman-16',
		repo: 'proton-cli',
	},
	urls: [
		'https://github.com/roman-16/proton-cli/releases/download/v{version}/proton-cli_{version}_windows_arm64.zip',
		'https://github.com/roman-16/proton-cli/releases/download/v{version}/proton-cli_{version}_windows_amd64.zip',
	],
});
