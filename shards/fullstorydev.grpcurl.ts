export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fullstorydev',
		repo: 'grpcurl',
	},
	urls: [
		{
			url: 'https://github.com/fullstorydev/grpcurl/releases/download/{github.rawTag}/grpcurl_{version}_windows_x86_32.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://github.com/fullstorydev/grpcurl/releases/download/{github.rawTag}/grpcurl_{version}_windows_x86_64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/fullstorydev/grpcurl/releases/download/{github.rawTag}/grpcurl_{version}_windows_arm64.zip',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
