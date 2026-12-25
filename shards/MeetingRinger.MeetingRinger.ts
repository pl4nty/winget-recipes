export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'meetingringer',
		repo: 'meetingringer',
	},
	urls: [
		'https://github.com/meetingringer/meetingringer/releases/download/v{version}/Meeting.Ringer_{version}_x64-setup.exe',
		'https://github.com/meetingringer/meetingringer/releases/download/v{version}/Meeting.Ringer_{version}_x64_en-US.msi',
	],
});
