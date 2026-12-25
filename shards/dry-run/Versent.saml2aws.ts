export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Versent',
		repo: 'saml2aws',
	},
	urls: [
		'https://github.com/Versent/saml2aws/releases/download/v{version}/saml2aws_{version}_windows_amd64.msi',
		'https://github.com/Versent/saml2aws/releases/download/v{version}/saml2aws_{version}_windows_amd64.zip',
		'https://github.com/Versent/saml2aws/releases/download/v{version}/saml2aws_{version}_windows_armv6.zip',
		'https://github.com/Versent/saml2aws/releases/download/v{version}/saml2aws_{version}_windows_arm64.zip',
	],
});
