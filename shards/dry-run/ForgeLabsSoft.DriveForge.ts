export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ForgeLabsSoft',
		repo: 'driveforge',
	},
	urls: ['https://github.com/ForgeLabsSoft/driveforge/releases/download/v{version}/DriveForge.exe'],
});
