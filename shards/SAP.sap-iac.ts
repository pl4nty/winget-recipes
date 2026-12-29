export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SAP',
		repo: 'iac-spec-kit-for-sap-business-ai-platform',
	},
	urls: [
		'https://github.com/SAP/iac-spec-kit-for-sap-business-ai-platform/releases/download/v{version}/sap-iac_{version}_windows_amd64.exe',
	],
});
