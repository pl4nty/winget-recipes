export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jerryxfu',
		repo: 'technexus-releases',
	},
	urls: [
		'https://github.com/jerryxfu/technexus-releases/releases/download/v{version}/TechNexus-windows-x64.msi',
		'https://github.com/jerryxfu/technexus-releases/releases/download/v{version}/TechNexus-windows-arm64.msi',
	],
});
