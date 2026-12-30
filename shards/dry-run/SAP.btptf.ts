export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SAP',
		repo: 'terraform-exporter-btp',
	},
	urls: [
		'https://github.com/SAP/terraform-exporter-btp/releases/download/v{version}/btptf_{version}_windows_amd64.exe',
		'https://github.com/SAP/terraform-exporter-btp/releases/download/v{version}/btptf_{version}_windows_arm64.exe',
	],
});
