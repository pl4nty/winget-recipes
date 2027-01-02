export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Pranav-Nexus',
		repo: 'omniget',
	},
	urls: [
		'https://github.com/Pranav-Nexus/omniget/releases/download/v{version}/OmniGetSetup-x86.exe',
		'https://github.com/Pranav-Nexus/omniget/releases/download/v{version}/OmniGetSetup.exe',
	],
});
