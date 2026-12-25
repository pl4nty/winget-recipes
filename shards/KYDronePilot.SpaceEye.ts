export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/KYDronePilot/SpaceEye/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'KYDronePilot',
		repo: 'SpaceEye',
		tag: 'v{version}',
	},
});
