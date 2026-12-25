export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xingkongliang',
		repo: 'skills-manager',
	},
	urls: [
		'https://github.com/xingkongliang/skills-manager/releases/download/v{version}/skills-manager_{version}_x64-setup.exe',
		'https://github.com/xingkongliang/skills-manager/releases/download/v{version}/skills-manager_{version}_x64_en-US.msi',
	],
});
