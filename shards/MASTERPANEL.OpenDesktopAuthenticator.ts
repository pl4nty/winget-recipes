export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'opendesktopauthenticator',
		repo: 'open-desktop-authenticator',
	},
	urls: [
		'https://github.com/opendesktopauthenticator/open-desktop-authenticator/releases/download/v{version}/open-desktop-authenticator-{version}-x64-setup.exe',
	],
});
