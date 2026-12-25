export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'objectyan',
		repo: 'CyberSlacker',
	},
	urls: [
		'https://github.com/objectyan/CyberSlacker/releases/download/v{version}/CyberSlacker_{version}_x86.msi',
		'https://github.com/objectyan/CyberSlacker/releases/download/v{version}/CyberSlacker_{version}_x64.msi',
		'https://github.com/objectyan/CyberSlacker/releases/download/v{version}/CyberSlacker_{version}_arm64.msi',
	],
});
