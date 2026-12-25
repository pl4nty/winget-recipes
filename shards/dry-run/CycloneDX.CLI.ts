export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CycloneDX',
		repo: 'cyclonedx-cli',
	},
	urls: [
		'https://github.com/CycloneDX/cyclonedx-cli/releases/download/v{version}/cyclonedx-win-x86.exe',
		'https://github.com/CycloneDX/cyclonedx-cli/releases/download/v{version}/cyclonedx-win-x64.exe',
		'https://github.com/CycloneDX/cyclonedx-cli/releases/download/v{version}/cyclonedx-win-arm64.exe',
	],
});
