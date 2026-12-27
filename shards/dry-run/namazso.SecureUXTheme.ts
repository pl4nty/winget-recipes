export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'namazso',
		repo: 'SecureUxTheme',
	},
	urls: [
		'https://github.com/namazso/SecureUxTheme/releases/download/v{version}/SecureUxTheme_x86.msi',
		'https://github.com/namazso/SecureUxTheme/releases/download/v{version}/SecureUxTheme_x64.msi',
		'https://github.com/namazso/SecureUxTheme/releases/download/v{version}/SecureUxTheme_ARM64.msi',
	],
});
