export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'YARC-Official',
		repo: 'YARC-Launcher',
	},
	urls: [
		'https://github.com/YARC-Official/YARC-Launcher/releases/download/v{version}/YARC.Launcher_{version}_x64_en-US.msi',
		'https://github.com/YARC-Official/YARC-Launcher/releases/download/v{version}/YARC.Launcher_{version}_x64_en-US.msi.zip',
	],
});
