export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Swiftwave',
		repo: 'swiftwave-tweaks',
	},
	urls: [
		'https://github.com/Swiftwave/swiftwave-tweaks/releases/download/v{version}/SwiftwaveTweaks-{version}-x64.msi',
	],
});
