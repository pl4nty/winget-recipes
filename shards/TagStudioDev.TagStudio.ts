export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TagStudioDev',
		repo: 'TagStudio',
	},
	urls: [
		'https://github.com/TagStudioDev/TagStudio/releases/download/v{version}/tagstudio_v{version}_windows_x86_64_portable.zip',
	],
});
