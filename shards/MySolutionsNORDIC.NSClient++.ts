export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mickem',
		repo: 'nscp',
	},
	urls: [
		'https://github.com/mickem/nscp/releases/download/{version}/NSCP-{version}-Win32-legacy-xp.msi',
		'https://github.com/mickem/nscp/releases/download/{version}/NSCP-{version}-x64.msi',
		'https://github.com/mickem/nscp/releases/download/{version}/NSCP-{version}-ARM64.msi',
	],
});
