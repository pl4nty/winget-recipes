export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OctopusDeploy',
		repo: 'cli',
	},
	urls: [
		'https://github.com/OctopusDeploy/cli/releases/download/v{version}/octopus_{version}_windows_amd64.msi',
	],
});
