export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'skillhub-club',
		repo: 'skillhub-desktop',
	},
	urls: [
		'https://github.com/skillhub-club/skillhub-desktop/releases/download/v{version}/SkillHub.Desktop_{version}_x64-setup.exe',
		'https://github.com/skillhub-club/skillhub-desktop/releases/download/v{version}/SkillHub.Desktop_{version}_x64_en-US.msi',
	],
});
