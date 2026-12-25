export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'splunk',
		repo: 'acs-cli',
	},
	urls: [
		'https://github.com/splunk/acs-cli/releases/download/v{version}/acs_v{version}_windows_amd64_installer.exe',
		'https://github.com/splunk/acs-cli/releases/download/v{version}/acs_v{version}_windows_amd64.zip',
	],
});
